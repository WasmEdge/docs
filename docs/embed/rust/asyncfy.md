---
sidebar_position: 6
---

# Call Wasm from async Rust

A guest can call a Rust host function that waits for I/O. Use the async VM to let the Rust executor run other tasks during the wait. The guest calls an ordinary Wasm import.

The async VM in SDK 0.17.1 requires Linux and the `async` Cargo feature. The SDK enables this feature by default. Start with the [Rust SDK setup](intro.md). Keep the SDK dependency for your platform and add Tokio under `[dependencies]`. If you disabled the SDK's default features, add `async` to its feature list.

```toml
tokio = { version = "1", features = ["macros", "rt", "time"] }
```

Replace `src/main.rs` with the code below. The guest imports `timer.wait`. The host implements it with a Tokio timer and returns the integer `7` when the timer expires.

```rust
use std::{collections::HashMap, time::Duration};
use wasmedge_sdk::{
    r#async::{import::ImportObjectBuilder, vm::Vm},
    wat2wasm, Module, Store, WasmValue,
};

#[tokio::main(flavor = "current_thread")]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut timer = ImportObjectBuilder::new("timer", ())?;
    timer.with_func::<(), i32>("wait", |_, _, _, _| {
        Box::new(async {
            tokio::time::sleep(Duration::from_millis(10)).await;
            Ok(vec![WasmValue::from_i32(7)])
        })
    })?;
    let mut timer = timer.build();

    let imports = HashMap::from([("timer".to_owned(), &mut timer)]);
    let mut vm = Vm::new(Store::new(None, imports)?);
    let bytes = wat2wasm(br#"(module
        (import "timer" "wait" (func $wait (result i32)))
        (func (export "run") (result i32) call $wait))"#)?;
    vm.register_module(None, Module::from_bytes(None, bytes)?)?;

    let result = vm.run_func(None, "run", []).await?;
    println!("{}", result[0].to_i32());
    Ok(())
}
```

Run `cargo run` on Linux. It prints `7`. Both `ImportObjectBuilder` and `Vm` come from `wasmedge_sdk::r#async` in this example. Use the [synchronous VM](function.md) for a host function that returns immediately.
