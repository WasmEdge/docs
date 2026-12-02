---
sidebar_position: 4
---

# Build a native plug-in in Rust

Build a shared library that exports a WebAssembly global. The plug-in is named `answer_plugin`. Its module is named `numbers` and exports an immutable `i32` global named `answer`. A guest will read its value, `42`.

Install a stable Rust toolchain, the WasmEdge 0.17.1 shared library and headers, and `wat2wasm` from [WABT](https://github.com/WebAssembly/wabt). This example uses `wasmedge-sys` 0.21.0, the C API bindings from the Rust SDK 0.17.1 release. WasmEdge reads the module names and creation callbacks from the [plug-in descriptor](https://github.com/WasmEdge/WasmEdge/blob/0.17.1/include/api/wasmedge/wasmedge_plugin.h).

## Create the library

```sh
cargo new --lib --edition 2024 answer_plugin
cd answer_plugin
```

Add these settings to `Cargo.toml`. Put the dependency under the existing `[dependencies]` heading.

```toml
[dependencies]
wasmedge-sys = { version = "=0.21.0", default-features = false }

[lib]
crate-type = ["cdylib"]
```

If you installed WasmEdge in a custom directory, set `WASMEDGE_DIR` to the directory that contains `include/` and `lib/`.

## Export the module

Replace `src/lib.rs` with the code below. WasmEdge calls `create_module` each time a host requests a new instance. The module owns the global after `WasmEdge_ModuleInstanceAddGlobal` returns.

```rust
use std::ptr;
use wasmedge_sys::ffi as c;

unsafe extern "C" fn create_module(
    _: *const c::WasmEdge_ModuleDescriptor,
) -> *mut c::WasmEdge_ModuleInstanceContext {
    unsafe {
        let name = c::WasmEdge_StringWrap(c"numbers".as_ptr(), 7);
        let module = c::WasmEdge_ModuleInstanceCreate(name);
        if module.is_null() {
            return ptr::null_mut();
        }

        let ty = c::WasmEdge_GlobalTypeCreate(
            c::WasmEdge_ValTypeGenI32(),
            c::WasmEdge_Mutability_Const,
        );
        let global = c::WasmEdge_GlobalInstanceCreate(ty, c::WasmEdge_ValueGenI32(42));
        c::WasmEdge_GlobalTypeDelete(ty);
        if global.is_null() {
            c::WasmEdge_ModuleInstanceDelete(module);
            return ptr::null_mut();
        }

        let name = c::WasmEdge_StringWrap(c"answer".as_ptr(), 6);
        c::WasmEdge_ModuleInstanceAddGlobal(module, name, global);
        module
    }
}

// WasmEdge reads these descriptors through the C ABI. Both live as long as the library.
static mut MODULE: c::WasmEdge_ModuleDescriptor = c::WasmEdge_ModuleDescriptor {
    Name: c"numbers".as_ptr(),
    Description: c"Numeric constants".as_ptr(),
    Create: Some(create_module),
};

static mut PLUGIN: c::WasmEdge_PluginDescriptor = c::WasmEdge_PluginDescriptor {
    Name: c"answer_plugin".as_ptr(),
    Description: c"A plug-in that exports an integer".as_ptr(),
    APIVersion: c::WasmEdge_Plugin_CurrentAPIVersion,
    Version: c::WasmEdge_PluginVersionData { Major: 1, Minor: 0, Patch: 0, Build: 0 },
    ModuleCount: 1,
    ModuleDescriptions: &raw mut MODULE,
    ProgramOptionCount: 0,
    ProgramOptions: ptr::null_mut(),
};

#[unsafe(no_mangle)]
pub extern "C" fn WasmEdge_Plugin_GetDescriptor() -> *const c::WasmEdge_PluginDescriptor {
    &raw const PLUGIN
}
```

## Test with a guest

Build the plug-in for your host platform.

```sh
cargo build --release
```

Save this guest as `read.wat`. Its import names match the module and global names in the plug-in.

```wat
(module
  (import "numbers" "answer" (global $answer i32))
  (func (export "read") (result i32) (global.get $answer)))
```

Compile the guest and point WasmEdge at the plug-in file. On Linux, use the `.so` file shown below. On macOS, use `libanswer_plugin.dylib`. The command prints `42`.

```sh
wat2wasm read.wat -o read.wasm
WASMEDGE_PLUGIN_PATH="$PWD/target/release/libanswer_plugin.so" wasmedge --reactor read.wasm read
```

To use the same plug-in in a Rust application, follow [Load a plug-in in a Rust host](../../embed/use-case/plugin/rust_sdk.md).
