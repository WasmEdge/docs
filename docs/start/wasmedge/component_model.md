---
sidebar_position: 4
---

# Component Model

The component model for WASM would dramatically improve WASM module’s reusability and composability. It will allow better access from one WASM module to other modules and systems, including the operating system APIs (e.g., networking).

WasmEdge 0.18 supports loading and validating components, including async component types. To validate a component binary with the experimental component model enabled, run:

```bash
wasmedge validate --enable-component component.wasm
```

Execution support is partial. WasmEdge implements synchronous `canon lift` and `canon lower`. See the [0.18.0 release notes](https://github.com/WasmEdge/WasmEdge/releases/tag/0.18.0) and the [component model tracking issue](https://github.com/WasmEdge/WasmEdge/issues/4236).
