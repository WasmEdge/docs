---
sidebar_position: 1
---

# Pass data between a host and a guest

Core Wasm functions use values such as integers for arguments and results. To exchange a string or byte array, the host and guest agree on how to store the bytes in linear memory and how to pass their location.

- [Rust host](rust.md) — use the Rust SDK to copy bytes and call the guest with an offset and a length.
- [Go host](../go/bindgen.md) — use WasmEdge-bindgen with a Rust guest to handle the conversion.
