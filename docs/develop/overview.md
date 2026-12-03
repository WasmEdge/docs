---
sidebar_position: 1
---

# Write a WebAssembly application

Use these guides if you are writing the program that runs **inside WasmEdge**. Start with the language of your application.

| Language | First application |
| --- | --- |
| Rust | [Set up the Rust toolchain](rust/setup.md), then [build and run a Rust module](rust/hello_world.md). |
| Go | Compile a WASI program with the [standard Go compiler](go/native-go-wasi.md) or [TinyGo](go/hello_world.md). |
| C / C++ | [Compile and run a C program with Emscripten](c/hello_world.md). |
| JavaScript | [Run a script with QuickJS on WasmEdge](javascript/hello_world.md). |

Once your first program runs, try [serving HTTP from Rust](rust/http_service/server.md), [using sockets in C](c/networking.md), or [loading JavaScript modules](javascript/modules.md).

If your application needs to **load and call someone else's Wasm module**, choose the [host SDK for your application](../embed/overview.md). To run an application you already have, see the [runtime quick start](../start/cli-quickstart.md) or [container and Kubernetes guides](deploy/intro.md).
