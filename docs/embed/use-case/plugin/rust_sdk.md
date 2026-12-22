---
sidebar_position: 2
---

# Load a plug-in in a Rust host

A plug-in supplies one or more named modules. Load the plug-in, create an instance of the module your guest imports, and register the instance in the store. The plug-in name and the module name can differ.

## Run a guest with WASI logging

WasmEdge 0.17.1 includes the `wasi_logging` plug-in. Its module is named `wasi:logging/logging`. Start with the Cargo project from the [Rust SDK guide](../../rust/intro.md). Replace `src/main.rs` with this program.

```rust
use std::collections::HashMap;
use wasmedge_sdk::{params, plugin::PluginManager, wat2wasm, Module, Store, Vm};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    PluginManager::load(None)?;
    let plugin = PluginManager::find("wasi_logging")?;
    let module_name = "wasi:logging/logging";
    let mut logging = plugin.mod_instance(module_name)?;
    let imports = HashMap::from([(module_name.to_owned(), &mut logging)]);
    let mut vm = Vm::new(Store::new(None, imports)?);

    let wasm = wat2wasm(br#"
        (module
          (import "wasi:logging/logging" "log"
            (func $log (param i32 i32 i32 i32 i32)))
          (memory 1)
          (data (i32.const 0) "Hello from Wasm")
          (func (export "hello")
            (call $log
              (i32.const 2)
              (i32.const 0) (i32.const 0)
              (i32.const 0) (i32.const 15))))
    "#)?;
    vm.register_module(None, Module::from_bytes(None, wasm)?)?;
    vm.run_func(None, "hello", params!())?;
    Ok(())
}
```

Run `cargo run`. The guest logs `Hello from Wasm` to standard output at the info level. The last two arguments to `log` give the offset and byte length of the message in guest memory.

## Load an installed plug-in

`PluginManager::load(None)?` uses the default search paths, including `WASMEDGE_PLUGIN_PATH`. To load a specific shared library or directory, pass `Some(path)` to `load`. Use a native library built for your runtime version and platform.

Check `PluginManager::names()` for the plug-in name. Use `PluginManager::find(name)?` to get the plug-in and `plugin.mod_names()` to list its modules. Use the module name in both the guest import and the store.

For example, after you [build the Rust example plug-in](../../../contribute/plugin/develop_plugin_rustsdk.md), use `PluginManager::find("answer_plugin")?` and `plugin.mod_instance("numbers")?`. The guest can then import the `answer` global from `numbers`.

WasmEdge removed the `wasmedge_process` plug-in in 0.18.0. If your guest imports it, use WasmEdge 0.17.2 or earlier with a matching Rust SDK. See the [process plug-in guide](../../../contribute/source/plugin/process.md).
