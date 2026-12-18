---
sidebar_position: 4
---

# Component Model

The component model for WASM would dramatically improve WASM module’s reusability and composability. It will allow better access from one WASM module to other modules and systems, including the operating system APIs (e.g., networking).

WasmEdge 0.19 supports loading, validating, instantiating, and executing components, including the async features, and passes the component model spec tests. The support is experimental and turned on by the `--enable-component` option. To validate or instantiate a component binary, run:

```bash
wasmedge validate --enable-component component.wasm
wasmedge instantiate --enable-component component.wasm
```

To call a function exported by a component, give the function name and its arguments after the component. The arguments and the results are limited to the 32-bit and 64-bit integers, the floating-point numbers, and the strings.

```bash
wasmedge --enable-component component.wasm add 1 2
```

WasmEdge 0.19 does not provide the WASI host components yet, so the components which import the `wasi:*` interfaces cannot be instantiated. See the [0.19.0 release notes](https://github.com/WasmEdge/WasmEdge/releases/tag/0.19.0) and the [component model tracking issue](https://github.com/WasmEdge/WasmEdge/issues/4236).
