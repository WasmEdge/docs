---
sidebar_position: 3
description: Expose a Rust function and its state to a WebAssembly guest.
---

# Call a Rust host function from Wasm

A guest can import a function that the host defines. In this example, the guest asks the host for the next number in a sequence. The counter stays in Rust and keeps its value between calls.

Start with the [Rust host project](intro.md#create-the-host). Replace `src/main.rs` with the following code.

```rust
use std::{collections::HashMap, error::Error};
use wasmedge_sdk::{
    error::CoreError, params, wat2wasm, CallingFrame, ImportObjectBuilder,
    Instance, Module, Store, Vm, WasmValue,
};

fn next(
    count: &mut i32,
    _instance: &mut Instance,
    _frame: &mut CallingFrame,
    _args: Vec<WasmValue>,
) -> Result<Vec<WasmValue>, CoreError> {
    *count = count.saturating_add(1);
    Ok(vec![WasmValue::from_i32(*count)])
}

fn main() -> Result<(), Box<dyn Error>> {
    let mut builder = ImportObjectBuilder::new("counter", 0_i32)?;
    builder.with_func::<(), i32>("next", next)?;
    let mut counter = builder.build();

    let mut imports = HashMap::new();
    imports.insert("counter".to_owned(), &mut counter);
    let mut vm = Vm::new(Store::new(None, imports)?);

    let bytes = wat2wasm(
        br#"(module
            (import "counter" "next" (func $next (result i32)))
            (func (export "read") (result i32) call $next))"#,
    )?;
    vm.register_module(None, Module::from_bytes(None, bytes)?)?;

    for _ in 0..2 {
        let values = vm.run_func(None, "read", params!())?;
        println!("{}", values[0].to_i32());
    }
    Ok(())
}
```

Run `cargo run`. The first call prints `1` and the second prints `2`.

The module name (`counter`), function name (`next`), and signature must match the guest's import. In `with_func::<(), i32>`, `()` means the function takes no Wasm arguments. The callback receives the counter separately as mutable host data.

To exchange data through guest memory, see [Pass strings and bytes](complex_data.md). For a callback that awaits work on Linux, see [Call Wasm from async Rust](asyncfy.md).
