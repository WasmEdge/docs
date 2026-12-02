---
sidebar_position: 7
description: Choose a WebAssembly standard, execution mode, and memory limit for a Rust host.
---

# Configure the runtime

SDK 0.17.1 uses the interpreter and enables the WebAssembly 3.0 proposal set by default. Use a `Config` when your host needs a particular standard, execution mode, or memory limit. Pass the same config to the module loader and the store so that the SDK validates and runs the module with the same settings.

## Set a memory limit

In the [quick start project](/embed/rust/intro), replace `src/main.rs` with this example. It selects the WebAssembly 2.0 proposal set and limits each linear memory to two 64 KiB pages. The guest starts with one page and tries to grow by two. The WebAssembly `memory.grow` instruction returns `-1` when the request exceeds the limit.

```rust
use std::collections::HashMap;
use wasmedge_sdk::{
    config::{CommonConfigOptions, ConfigBuilder, RuntimeConfigOptions},
    vm::SyncInst, wat2wasm, Module, Store, Vm, WasmStandard,
};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let options = CommonConfigOptions::from_wasm_standard(WasmStandard::Wasm2);
    let config = ConfigBuilder::new(options)
        .with_runtime_config(RuntimeConfigOptions::default().max_memory_pages(2))
        .build()?;

    let bytes = wat2wasm(br#"(module
        (memory 1)
        (func (export "grow") (result i32)
            i32.const 2
            memory.grow))"#)?;
    let module = Module::from_bytes(Some(&config), bytes)?;
    let imports = HashMap::<String, &mut dyn SyncInst>::new();
    let mut vm = Vm::new(Store::new(Some(&config), imports)?);
    vm.register_module(None, module)?;
    let result = vm.run_func(None, "grow", [])?;
    println!("{}", result[0].to_i32());
    Ok(())
}
```

Run `cargo run`. WasmEdge reports the two-page limit, and the host prints `-1`.

## Select an execution mode

Call `.run_mode(...)` on `CommonConfigOptions` before you build the config. Import `RunMode` from `wasmedge_sdk`.

| Mode | When to use it |
| --- | --- |
| `RunMode::Interpreter` | Run Wasm bytecode with the default engine. |
| `RunMode::Jit` | Compile bytecode at run time with a JIT-enabled WasmEdge library. |
| `RunMode::Aot` | Load native code from a WasmEdge AOT artifact built for the host. |

For a universal Wasm binary, select `RunMode::Aot` to use its embedded AOT code. Enable the SDK's `aot` Cargo feature if the Rust host also needs the `Compiler` API to produce an artifact. See the [0.17.1 configuration API](https://docs.rs/wasmedge-sdk/0.17.1/wasmedge_sdk/config/index.html).
