---
sidebar_position: 2
description: Build a WASI Preview 1 command and run it from a Rust host.
---

# Run a WASI command

A WASI Preview 1 command imports functions from `wasi_snapshot_preview1` to read arguments and write output. The Rust host supplies these functions through a `WasiModule` and calls the guest's `_start` export.

## Build the guest

Start in the [Rust host project](intro.md#create-the-host). Save the following guest program as `hello.rs` next to `Cargo.toml`.

```rust
fn main() {
    let name = std::env::args().nth(1).unwrap_or_else(|| "world".into());
    println!("Hello, {name}!");
}
```

Add the guest target and compile the program to `hello.wasm`.

```bash
rustup target add wasm32-wasip1
rustc --target wasm32-wasip1 hello.rs -o hello.wasm
```

## Supply WASI imports

Replace the host's `src/main.rs` with this code. The first argument is the guest program name. The second is the name to print. The two `None` values give the guest no environment variables or preopened directories.

```rust
use std::{collections::HashMap, error::Error};
use wasmedge_sdk::{params, wasi::WasiModule, Module, Store, Vm};

fn main() -> Result<(), Box<dyn Error>> {
    let mut wasi = WasiModule::create(Some(vec!["hello", "Ada"]), None, None)?;
    let mut imports = HashMap::new();
    imports.insert(wasi.name().to_owned(), wasi.as_mut());

    let mut vm = Vm::new(Store::new(None, imports)?);
    vm.register_module(None, Module::from_file(None, "hello.wasm")?)?;
    vm.run_func(None, "_start", params!())?;
    drop(vm);

    println!("Guest exit code: {}", wasi.exit_code());
    Ok(())
}
```

Run `cargo run` from the directory that contains `hello.wasm`. The guest prints the greeting. The host then reads the exit code from the WASI module.

```text
Hello, Ada!
Guest exit code: 0
```

To pass an environment variable, supply `Some(vec!["MODE=test"])` as the second argument to `WasiModule::create`. To share a directory, supply a `guest_path:host_path` pair as the third argument. For example, `Some(vec!["/data:./input"])` lets the guest open `/data` when the host has an `input` directory.
