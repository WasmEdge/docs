---
sidebar_position: 1
---

# Embed WasmEdge in your application

If your application needs to load a WebAssembly module and call its functions, your application is the **host**. Choose the language your host is written in. If you are writing the code that will be compiled into a `.wasm` file, start with [Build a Wasm application](../develop/overview.md).

| Host language | First guide |
| --- | --- |
| C | [Call a Wasm function from C, link the runtime and check the result](c/intro.md) |
| C++ | [Call WasmEdge from C++ using the C API](c++/intro.md) |
| Go | [Set up the Go SDK](go/intro.md) and [run a Wasm application from Go](go/app.md) |
| Rust | [Set up the Rust SDK](rust/intro.md) and [run a Wasm application from Rust](rust/app.md) |

## Common integration tasks

- [Expose a C host function to a Wasm module](c/host_function.md).
- [Pass strings and other complex values between the host and guest](data/intro.md) in Go or Rust, or [pass an external reference from C](c/externref.md).
- Load a runtime plug-in from the [C API](use-case/plugin/c_sdk.md), [Go SDK](use-case/plugin/go_sdk.md), or [Rust SDK](use-case/plugin/rust_sdk.md).
- [Work with component interfaces using witc](witc.md).
- Explore how hosts embed Wasm for [database functions](use-case/libsql.md) and [server-side rendering](use-case/ssr-modern-ui.md).

![A host application uses a WasmEdge SDK to run Wasm modules](embed_arch.png)
