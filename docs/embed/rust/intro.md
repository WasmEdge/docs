---
sidebar_position: 1
description: Create a Rust host with wasmedge-sdk 0.17.1 and call a WebAssembly function.
---

# Run your first Wasm function in Rust

The Rust SDK lets a native Rust program load a WebAssembly (Wasm) module and call its functions. The native program is the **host**. The code inside the module is the **guest**. In this example, the host passes two integers to the guest and prints their sum.

If you want to compile a Rust program to Wasm, start with [the Rust guest guide](../../develop/rust/hello_world.md).

## Create the host

Install a stable Rust toolchain, a native C/C++ toolchain, and `libclang`. The SDK uses `libclang` to read the WasmEdge C headers. On Ubuntu, install `build-essential` and `libclang-dev`. On macOS, install the Xcode Command Line Tools.

Create a binary project and open its directory.

```bash
cargo new --bin wasm-host
cd wasm-host
```

On macOS or Linux with glibc, add this line under `[dependencies]` in `Cargo.toml`. The `standalone` feature downloads the WasmEdge 0.17.1 shared library at build time. Downloads support x86-64 and Arm64.

```toml
wasmedge-sdk = { version = "=0.17.1", features = ["standalone"] }
```

For Linux with musl, use `bundled` to download the static library. For Windows or a local WasmEdge installation, see [linking options](reference.md#link-the-native-library).

## Load and call a function

Replace `src/main.rs` with this code. The guest is written in WebAssembly text format (WAT). It exports an `add` function that takes two `i32` values and returns one `i32`.

```rust
use std::{collections::HashMap, error::Error};
use wasmedge_sdk::{params, vm::SyncInst, wat2wasm, Module, Store, Vm, WasmVal};

fn main() -> Result<(), Box<dyn Error>> {
    let bytes = wat2wasm(
        br#"(module
            (func (export "add") (param i32 i32) (result i32)
                local.get 0
                local.get 1
                i32.add))"#,
    )?;
    let module = Module::from_bytes(None, bytes)?;

    let imports = HashMap::<String, &mut dyn SyncInst>::new();
    let mut vm = Vm::new(Store::new(None, imports)?);
    vm.register_module(Some("math"), module)?;

    let result = vm.run_func(Some("math"), "add", params!(2_i32, 3_i32))?;
    println!("2 + 3 = {}", result[0].to_i32());
    Ok(())
}
```

Run the native host.

```bash
cargo run
```

The host prints `2 + 3 = 5`. The empty map in `Store::new` works because the guest has no imports. The name `math` tells the VM which registered module to call. To use a compiled file, replace the WAT conversion and `Module::from_bytes` with `Module::from_file(None, "math.wasm")?`.

## Choose your next task

- [Run a WASI command](app.md) to pass arguments to a guest program.
- [Call a Rust host function from Wasm](function.md) to let a guest use host state.
- [Pass strings and bytes](complex_data.md) through guest memory.
- [Load a plug-in](../use-case/plugin/rust_sdk.md) to supply an import such as WASI logging or [WASI-NN for inference](ai.md).
- [Call Wasm from async Rust](asyncfy.md) when a host function waits for I/O on Linux.
- [Configure the runtime](configure.md), [update an older host](migrate.md), or check the [SDK reference](reference.md).
