---
sidebar_position: 9
description: Check native library versions, linking options, Cargo features, and API documentation for wasmedge-sdk 0.17.1.
---

# Rust SDK reference

## Match the SDK to the runtime

Use the `wasmedge-sdk` crate in the native host project. SDK **0.17.1** targets the WasmEdge **0.17.1** C headers and library. For earlier releases, see the [upstream compatibility table](https://github.com/WasmEdge/wasmedge-rust-sdk/blob/0.17.1/README.md#compatibility-matrix).

| Crate in the 0.17.1 release | Version | Purpose |
| --- | --- | --- |
| `wasmedge-sdk` | 0.17.1 | Load modules, provide imports, and call guest functions from Rust. |
| `wasmedge-sys` | 0.21.0 | Bind Rust to the native WasmEdge C API. |
| `wasmedge-types` | 0.6.1 | Share types and errors between the SDK and the bindings. |
| `wasmedge-macro` | 0.6.1 | Provide macros for Rust host functions. |
| `async-wasi` | 0.2.2 | Provide async WASI support on Linux. |

These are the versions published together. Cargo can select a compatible patch release, such as `wasmedge-sys` 0.21.1. Check `Cargo.lock` for the version your project uses.

## Link the native library

Choose one dependency line for `[dependencies]` in the host's `Cargo.toml`.

| Library source | Dependency line | What the host needs |
| --- | --- | --- |
| Installed shared library | `wasmedge-sdk = "=0.17.1"` | Install the 0.17.1 headers and shared library for the build. The system loader must be able to find the library when the host runs. |
| Downloaded shared library | `wasmedge-sdk = { version = "=0.17.1", features = ["standalone"] }` | Cargo downloads the library at build time. Ship the shared library with the host or install it on the destination system. |
| Downloaded static library | `wasmedge-sdk = { version = "=0.17.1", features = ["bundled"] }` | Cargo downloads WasmEdge and links it into the host binary. The host can still depend on system libraries. |
| Installed static library | `wasmedge-sdk = { version = "=0.17.1", features = ["static"] }` | Supply a static WasmEdge build and its link dependencies. |

For an installed library, set `WASMEDGE_DIR` to the installation prefix. For separate header and library directories, set both `WASMEDGE_INCLUDE_DIR` and `WASMEDGE_LIB_DIR`. The include directory must contain `wasmedge/wasmedge.h`. On Linux and macOS the build also checks `$HOME/.wasmedge`, `/usr/local`, and `$HOME/.local`. Set `VERSION=0.17.1` in the [version-specific install command](../../start/install.md#install-a-specific-version-of-wasmedge).

If a host builds but cannot find the shared library, set `LD_LIBRARY_PATH` on Linux or `DYLD_LIBRARY_PATH` on macOS to its directory before you run the host. For example, use `$WASMEDGE_DIR/lib` if you installed the library there.

The build script supports these downloads. For Windows, supply a local WasmEdge 0.17.1 installation. For Linux static builds, install the development packages for `fmt` and `zstd` if your linker needs them. [Release archive list and linker settings](https://github.com/WasmEdge/wasmedge-rust-sdk/blob/0.17.1/crates/wasmedge-sys/build.rs)

| Host             | Shared (`standalone`) | Static (`bundled`) |
| ---------------- | --------------------- | ------------------ |
| Linux with glibc | x86-64, Arm64         | x86-64, Arm64      |
| Linux with musl  | —                     | x86-64, Arm64      |
| macOS            | Intel, Apple silicon  | Apple silicon      |

## Select SDK features

- `async` is on by default. It exposes the async APIs on Linux. See [Call Wasm from async Rust](asyncfy.md).
- `aot` exposes the ahead-of-time compiler API. To select how a module runs, see [Configure the runtime](configure.md).
- `wasi_nn` exposes model preload support. Install the native plugin for your backend. See [Run a WASI-NN guest](ai.md).
- `ffi` exposes low-level interfaces to native handles. See the [wasmedge-sys source](https://github.com/WasmEdge/wasmedge-rust-sdk/tree/0.17.1/crates/wasmedge-sys/src).

The [0.17.1 Cargo feature list](https://docs.rs/crate/wasmedge-sdk/0.17.1/features) includes all feature names and their dependencies.

## Find an API

| Task | API |
| --- | --- |
| Load a module and inspect its imports and exports | [Module](https://docs.rs/wasmedge-sdk/0.17.1/wasmedge_sdk/struct.Module.html) |
| Register imports and call a module | [Store](https://docs.rs/wasmedge-sdk/0.17.1/wasmedge_sdk/struct.Store.html), [Vm](https://docs.rs/wasmedge-sdk/0.17.1/wasmedge_sdk/struct.Vm.html) |
| Expose Rust functions to a guest | [ImportObjectBuilder](https://docs.rs/wasmedge-sdk/0.17.1/wasmedge_sdk/struct.ImportObjectBuilder.html) |
| Pass arguments, environment variables, or directories to a WASI command | [WasiModule](https://docs.rs/wasmedge-sdk/0.17.1/wasmedge_sdk/wasi/struct.WasiModule.html) |

For other types and methods, use the [full 0.17.1 API reference](https://docs.rs/wasmedge-sdk/0.17.1/wasmedge_sdk/). To update code that uses older APIs, follow the [migration guide](migrate.md).
