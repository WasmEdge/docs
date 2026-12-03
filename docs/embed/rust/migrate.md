---
sidebar_position: 8
description: Update a Rust host that uses an earlier WasmEdge SDK.
---

# Upgrade a Rust host to 0.17.1

SDK 0.17.1 targets the WasmEdge 0.17.1 native library. Update the host's dependency and confirm which native library it loads. If you install WasmEdge yourself, use headers and a library from the same release. See the [setup and linking options](/embed/rust/reference).

## From SDK 0.13.x and earlier

The VM and host function APIs changed in 0.14.0. If your code uses `VmBuilder`, update the host in this order.

1. Create the host modules that the guest imports. For WASI Preview 1, create a `WasiModule` with the guest's arguments, environment, and directory mappings. The [WASI command example](/embed/rust/app) shows how to pass arguments.
2. Put mutable references to the host modules in the store's import map. Keep the modules alive while the VM uses them. Construct the VM with `Vm::new(Store::new(config, imports)?)`.
3. Load the guest with `Module::from_file` or `Module::from_bytes`, then call `vm.register_module`. Use `None` for the active module or `Some("name")` for a named one. Pass the same name to `vm.run_func`.
4. Move callback state into the import module. Create an `ImportObjectBuilder` with the module name and state, then add each callback with `with_func`. The [host function example](/embed/rust/function) shows the callback signature and how to register the module.

The upstream [0.14.0 migration guide](https://github.com/WasmEdge/wasmedge-rust-sdk/blob/0.17.1/docs/Upgrade_to_0.14.0.md) shows the earlier and later APIs side by side.

## From SDK 0.14.0

The store and VM pattern still applies. Check the settings that affect your guest.

- **Execution mode.** Replace calls to `interpreter_mode` with `run_mode`. In 0.17.1, `interpreter_mode(false)` leaves the mode unchanged. Select `RunMode::Aot` if you rely on the compiled code in a universal Wasm binary.
- **WebAssembly proposals.** The default config uses the WasmEdge 0.17.1 proposal set. Select a `WasmStandard` preset if the host must accept a specific WebAssembly version. See [Configure the runtime](configure.md).
- **Native dependencies.** SDK 0.17.1 was released with `wasmedge-sys` 0.21.0. If your host also depends on `wasmedge-sys` directly, use a version that satisfies the SDK's requirement. Check the resolved versions in `Cargo.lock`.

Build the host, then run a guest that exercises its imports and exports. For a host that loads plug-ins, also test with the plug-in built for your runtime. See the [0.17.1 release notes](https://github.com/WasmEdge/wasmedge-rust-sdk/releases/tag/0.17.1).
