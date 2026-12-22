---
sidebar_position: 4
---

# Pass strings and bytes

A Wasm function can accept a string as two integers. One gives the byte offset in the guest's linear memory. The other gives the length in bytes. The host and guest must agree on the encoding, the size of the buffer, and who owns it.

This example passes a UTF-8 name to a guest function. The guest reserves 32 bytes for input at offset 0 and writes its reply at offset 64. The host can reuse both buffers after it copies the reply.

Start with the [Rust SDK setup](intro.md). Replace `src/main.rs` with this program.

```rust
use std::collections::HashMap;
use wasmedge_sdk::{params, vm::SyncInst, wat2wasm, AsInstance, Module, Store, Vm, WasmVal};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let bytes = wat2wasm(br#"(module
        (memory (export "memory") 1)
        (data (i32.const 64) "Hello, ")
        (func (export "greet") (param $src i32) (param $len i32) (result i32 i32)
            (memory.copy (i32.const 71) (local.get $src) (local.get $len))
            (i32.const 64)
            (i32.add (i32.const 7) (local.get $len))))"#)?;
    let imports = HashMap::<String, &mut dyn SyncInst>::new();
    let mut vm = Vm::new(Store::new(None, imports)?);
    vm.register_module(None, Module::from_bytes(None, bytes)?)?;

    let name = "Renée".as_bytes();
    if name.len() > 32 {
        return Err("name exceeds the input buffer".into());
    }
    let instance = vm.active_module_mut().ok_or("missing guest")?;
    instance.get_memory_mut("memory")?.set_data(name, 0)?;

    let result = vm.run_func(None, "greet", params!(0i32, name.len() as i32))?;
    let offset = result[0].to_i32() as u32;
    let length = u32::try_from(result[1].to_i32())?;
    if length > 39 {
        return Err("reply exceeds the output buffer".into());
    }
    let instance = vm.active_module().ok_or("missing guest")?;
    let reply = instance.get_memory_ref("memory")?.get_data(offset, length)?;
    println!("{}", String::from_utf8(reply)?);
    Ok(())
}
```

Run `cargo run`. It prints `Hello, Renée`. The `é` takes two bytes in UTF-8. Use the same offset and length convention for binary data and keep the result as a `Vec<u8>`.

The fixed offsets belong to this guest. For a guest that allocates storage on demand, use its allocation and release functions. Set a limit on the number of bytes you copy, and propagate errors from `set_data` and `get_data` when a range falls outside guest memory.
