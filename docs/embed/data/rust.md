---
sidebar_position: 2
---

# Pass data from a Rust host

With Rust SDK 0.17.1, copy a string or byte slice into the guest's exported memory. Call its Wasm function with the offset and length. The guest defines where you can write and how to read the result.

Follow [Pass strings and bytes](../rust/complex_data.md) for a complete example that sends a UTF-8 name and reads the guest's reply.
