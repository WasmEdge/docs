---
sidebar_position: 10
---

# Bindgen of Rust Functions

A Rust guest can export a function to a host application. When the function takes a string or returns bytes, both sides need to agree on how to pass that data in guest memory.

This example uses `wasmedge-bindgen` with a Go host. Add the `#[wasmedge_bindgen]` macro to the guest function. For a Rust host, see [Pass strings and bytes with the Rust SDK](../../embed/rust/complex_data.md).

```rust
use wasmedge_bindgen::*;
use wasmedge_bindgen_macro::*;

#[wasmedge_bindgen]
pub fn say(s: String) -> Result<Vec<u8>, String> {
  let r = String::from("hello ");
  return Ok((r + s.as_str()).as_bytes().to_vec());
}
```

The Go host uses the matching bindings to write the input and read the result. See the [Rust guest and Go host example](../../embed/go/function.md). To manage guest memory directly from Go, see [Passing data](../../embed/go/passing_data.md).
