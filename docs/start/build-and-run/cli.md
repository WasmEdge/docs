---
sidebar_position: 1
---

# The `wasmedge` CLI

To run your first module, follow [Run a Wasm file with the CLI](../cli-quickstart.md). For applications that require a native extension, see [Use a plug-in with the CLI](../use-plugins.md).

After installing WasmEdge, you can use the `wasmedge` CLI to execute WASM files. We will cover how to run WASM files with WasmEdge on your machine and Docker images.

The `wasmedge` binary is a command line interface (CLI) program that runs WebAssembly programs.

- In command mode, `wasmedge` calls the exported `_start` function. It must take no parameters and return no values.
- If the WebAssembly program contains one or more exported public functions, `wasmedge` could invoke individual functions in the reactor mode.

By default, the `wasmedge` will execute WebAssembly programs in interpreter mode. If you want to accelerate the WASM execution, we recommend to [compile the WebAssembly with the AOT compiler](aot.md) first, and then execute the AOT-compiled `.so`, `.dylib`, `.dll`, or `.wasm` (universal output format) in AOT mode with the `--run-mode=aot` option.

<!-- prettier-ignore -->
:::note
Use [`wasmedge compile`](aot.md) to compile a WebAssembly file into native code. Builds with LLVM also provide the standalone `wasmedgec` executable.
:::

The `wasmedge` CLI supports the following subcommands:

| Subcommand | Description |
| --- | --- |
| [`run`](run.md) | Execute a WebAssembly program. |
| [`compile`](aot.md) | Ahead-of-time compile a WebAssembly file into native code. |
| [`parse`](parse.md) | Parse a WebAssembly module and display its section details. |
| [`validate`](validate.md) | Validate a WebAssembly module against the specification. |
| [`instantiate`](instantiate.md) | Instantiate a WebAssembly module, checking that all imports can be resolved. |

```bash
$ wasmedge -v
wasmedge version {{ wasmedge_version }}
```

Users can run the `wasmedge -h` to realize the command line options quickly or [refer to the detailed `wasmedge` CLI options here](#options). The usage of the `wasmedge` tool will be:

```bash
$ wasmedge -h
USAGE
   wasmedge [SUBCOMMANDS] [OPTIONS] [--] WASM_OR_SO [ARG ...]

SUBCOMMANDS
   compile        Wasmedge compiler subcommand
   run            Wasmedge runtime tool subcommand
   parse          Wasmedge parse tool subcommand
   instantiate    Wasmedge instantiate tool subcommand
   validate       Wasmedge validate tool subcommand

...
```

The `wasmedge` CLI tool will execute the wasm file in interpreter mode by default. If the file has been compiled with `wasmedge compile` and the `--run-mode=aot` option is given, then WasmEdge will execute it in ahead-of-time(AOT) mode.

## Options

The options of the `wasmedge` CLI tool are as follows:

1. `-v|--version`: Show the version information and exit without running a program; other arguments are still checked, so an unknown option or an invalid value is reported as an error.
2. `-h|--help`: Show the help messages and exit without running a program; other arguments are still checked, so an unknown option or an invalid value is reported as an error.
3. _(Optional)_ `--reactor`: Enable the reactor mode.
   - In the reactor mode, `wasmedge` runs a specified function exported by the WebAssembly program.
   - WasmEdge will execute the function whose name should be given in `ARG[0]`.
   - If the module exports `_initialize`, WasmEdge calls it with no arguments before invoking another export.
4. _(Optional)_ `--dir`: Bind directories into WASI virtual filesystem.
   - Use `--dir guest_path:host_path` to bind the host path into the guest path in WASI virtual system.
   - Use `--dir guest_path:host_path:readonly` for read-only access. Omit the suffix for read-write access.
   - To include a literal `:` in either path, use `--dir guest_path::host_path` or `--dir guest_path::host_path::readonly` in builds that include [double-colon support](https://github.com/WasmEdge/WasmEdge/pull/5628). For example, in PowerShell, `wasmedge --dir 'data::C:\work\data' app.wasm` makes `C:\work\data` available as `data` to the guest.
   - On WasmEdge 0.18.1 or earlier, change into the Windows host directory first and use `--dir data:.` to map it to `data`.
5. _(Optional)_ `--env`: Assign the environment variables in WASI.
   - Use `--env ENV_NAME=VALUE` to assign the environment variable.
6. _(Optional)_ `--module`: Register additional WASM modules for linking.
   - Use `--module name:path` to register the WASM file in `path` with the module name `name`.
7. _(Optional)_ Statistics information:
   - Use `--enable-time-measuring` to show the execution time.
   - Use `--enable-gas-measuring` to show the amount of used gas.
   - Use `--enable-instruction-count` to display the number of executed instructions.
   - Or use `--enable-all-statistics` to enable all of the statistics options.
   - Use `--log-level=LEVEL` to control the logging level. Valid values are `off`, `trace`, `debug`, `info`, `warning`, `error`, `fatal`. Default is `info`.
8. _(Optional)_ Resource limitations:
   - Use `--time-limit MILLISECOND_TIME` to limit the execution time. Default value is `0` which specifies no limitation.
   - Use `--gas-limit GAS_LIMIT` to limit the execution cost.
   - Use `--memory-page-limit PAGE_COUNT` to set the limitation of pages(as size of 64 KiB) in every memory instance.
   - In upstream builds with [table limits](https://github.com/WasmEdge/WasmEdge/pull/5584), `--table-size-limit ELEMENTS` caps the number of elements in each table (default 10,000,000).
   - Use `--stack-size-limit BYTES` to limit the call stack size of execution. Default value is `0` which specifies the engine default (8 MiB for the interpreter, and 512 KiB for the compiled code). Available since `0.18.0`.
9. _(Optional)_ Execution mode:
   - Use `--run-mode=<interpreter|jit|aot|lazyjit>` to select the WASM execution engine (case-insensitive, default `interpreter`). Available since `0.17.0`.
     - Only `--run-mode=aot` executes the AOT-compiled code. In the other modes, the AOT-compiled code in the universal WASM format is ignored, and the AOT-compiled shared libraries (`.so`, `.dylib`, or `.dll`) are rejected.
     - The `jit` mode compiles the whole WASM when loading, and the `lazyjit` mode compiles each function on its first call. The `lazyjit` mode is available since `0.18.0`.
   - DEPRECATED: Use `--force-interpreter` to forcibly run WASM in interpreter mode. Use `--run-mode=interpreter` instead.
   - DEPRECATED: Use `--enable-jit` to enable Just-In-Time compiler for running WASM. Use `--run-mode=jit` instead.
10. _(Optional)_ WebAssembly proposals:
    - Use `--wasm-1` to set the execution environment as WASM 1.0 standard. This standard includes the following proposals:
      - [Import/Export of Mutable Globals](https://github.com/WebAssembly/mutable-global)
    - Use `--wasm-2` to set the execution environment as WASM 2.0 standard. This standard includes the WASM 1.0 and following proposals:
      - [Non-Trapping Float-to-Int Conversions](https://github.com/WebAssembly/nontrapping-float-to-int-conversions)
      - [Sign-Extension Operators](https://github.com/WebAssembly/sign-extension-ops)
      - [Multi-value](https://github.com/WebAssembly/multi-value)
      - [Bulk Memory Operations](https://github.com/WebAssembly/bulk-memory-operations)
      - [Reference Types](https://github.com/WebAssembly/reference-types)
      - [Fixed-width SIMD](https://github.com/webassembly/simd)
    - Use `--wasm-3` to set the execution environment as WASM 3.0 standard (Currently default since 0.16.0). This standard includes the WASM 2.0 and following proposals:
      - [Tail call](https://github.com/WebAssembly/tail-call)
      - [Extended Constant Expressions](https://github.com/WebAssembly/extended-const)
      - [Typed-Function References](https://github.com/WebAssembly/function-references)
      - [Garbage Collection](https://github.com/WebAssembly/gc)
      - [Multiple Memories](https://github.com/WebAssembly/multi-memory)
      - [Relaxed SIMD](https://github.com/webassembly/relaxed-simd)
      - [Exception Handling](https://github.com/WebAssembly/exception-handling)
      - [Memory64](https://github.com/WebAssembly/memory64)
    - Use `--disable-import-export-mut-globals` to disable the [Import/Export of Mutable Globals](https://github.com/WebAssembly/mutable-global) proposal (Default `ON`).
    - Use `--disable-non-trap-float-to-int` to disable the [Non-Trapping Float-to-Int Conversions](https://github.com/WebAssembly/nontrapping-float-to-int-conversions) proposal (Default `ON`).
    - Use `--disable-sign-extension-operators` to disable the [Sign-Extension Operators](https://github.com/WebAssembly/sign-extension-ops) proposal (Default `ON`).
    - Use `--disable-multi-value` to disable the [Multi-value](https://github.com/WebAssembly/multi-value) proposal (Default `ON`).
    - Use `--disable-bulk-memory` to disable the [Bulk Memory Operations](https://github.com/WebAssembly/bulk-memory-operations) proposal (Default `ON`).
    - Use `--disable-reference-types` to disable the [Reference Types](https://github.com/WebAssembly/reference-types) proposal (Default `ON`).
    - Use `--disable-simd` to disable the [Fixed-width SIMD](https://github.com/webassembly/simd) proposal (Default `ON`).
    - Use `--disable-tail-call` to disable the [Tail call](https://github.com/WebAssembly/tail-call) proposal (Default `ON`).
    - Use `--disable-extended-const` to disable the [Extended Constant Expressions](https://github.com/WebAssembly/extended-const) proposal (Default `ON`).
    - Use `--disable-function-reference` to disable the [Typed-Function References](https://github.com/WebAssembly/function-references) proposal (Default `ON`).
    - Use `--disable-gc` to disable the [Garbage Collection](https://github.com/WebAssembly/gc) proposal (Default `ON`).
    - Use `--disable-multi-memory` to disable the [Multiple Memories](https://github.com/WebAssembly/multi-memory) proposal (Default `ON`).
    - Use `--disable-relaxed-simd` to disable the [Relaxed SIMD](https://github.com/webassembly/relaxed-simd) proposal (Default `ON`).
    - Use `--disable-exception-handling` to disable the [Exception Handling](https://github.com/WebAssembly/exception-handling) proposal (Default `ON`).
    - Use `--disable-memory64` to disable the [Memory64](https://github.com/WebAssembly/memory64) proposal (Default `ON`).
    - Use `--enable-threads` to enable the [Threads](https://github.com/webassembly/threads) proposal (Default `OFF`).
    - Use `--enable-wide-arithmetic` to enable the [Wide Arithmetic](../wasmedge/extensions/wide-arithmetic.md) proposal in upstream development builds. WasmEdge 0.18.1 does not recognize this option.
    - Use `--enable-component` to enable experimental [Component Model](https://github.com/WebAssembly/component-model) support (default `OFF`).
    - Use `--enable-all` to enable ALL proposals above.
11. _(Optional)_ Other options:
    - Use `--forbidden-plugin NAME` to exclude a plugin from the VM.
    - Use `--allow-af-unix` to allow the WASI socket functions to use UNIX domain sockets (`AF_UNIX`).
    - Use `--enable-coredump` to write a coredump file named `coredump.<UNIX timestamp>` to the current directory when the WebAssembly program traps. Coredumps are only generated in the interpreter mode; in the other run modes the option is ignored with a warning.
    - Use `--coredump-for-wasmgdb` to write the coredump in the format expected by the [wasmgdb](https://github.com/xtuc/wasm-coredump/tree/main/bin/wasmgdb) debugger instead of the [WebAssembly tool conventions](https://github.com/WebAssembly/tool-conventions/blob/main/Coredump.md) format. This option also enables `--enable-coredump`.
12. WASM file (`/path/to/wasm/file`).
   - In upstream development builds with the [experimental WAT loader](https://github.com/WasmEdge/WasmEdge/commit/c90782a9a297ea37e069aaf545569b67a6e4f940) enabled at build time (`WASMEDGE_BUILD_WAT=ON`), pass `--enable-wat` to read a core module in text format. WasmEdge 0.18.1 requires a binary input.
13. _(Optional)_ `ARG` command line arguments array.
    - In reactor mode, the first argument will be the function name, and the arguments after `ARG[0]` will be parameters of wasm function `ARG[0]`.
    - In command mode, the arguments will be the command line arguments of the WASI `_start` function. They are also known as command line arguments(`argv`) for a standalone C/C++ program.

## TensorFlow Tools

<!-- prettier-ignore -->
:::note
The `WasmEdge-tensorflow-tools` has been deprecated after the 0.12.1 version and replaced by the plug-ins after the 0.13.0 version.
:::

If users install WasmEdge from the install script with the option `-e tf,image`, the WasmEdge CLI tools with TensorFlow and TensorFlow-Lite extensions will also be installed.

- `wasmedge-tensorflow` CLI tool
  - The `wasmedge` tool with TensorFlow, TensorFlow-Lite, and `wasmedge-image` extensions.
  - Only on `x86_64` and `aarch64` Linux platforms and `x86_64` MacOS.
- `wasmedge-tensorflow-lite` CLI tool
  - The `wasmedge` tool with TensorFlow-Lite, and `wasmedge-image` extensions.
  - Only on `x86_64` and `aarch64` Linux platforms, Android, and `x86_64` MacOS.

## Examples

### Build and run a standalone WebAssembly app

The Hello World example is a standalone Rust application that can be executed by the [WasmEdge CLI](../build-and-run/cli). Its source code and build instructions are available [here](https://github.com/second-state/rust-examples/tree/main/hello).

You will need to have the [Rust compiler installed](https://github.com/second-state/rust-examples/blob/main/README.md#prerequisites), and then use the following command to build the WASM bytecode file from the Rust source code.

```bash
cargo build --target wasm32-wasip1 --release
```

You can then use the `wasmedge` command to run the program.

```bash
$ wasmedge target/wasm32-wasip1/release/hello.wasm
Hello WasmEdge!
```

#### Execute with `statistics` enabled

The CLI supports `--enable-all-statistics` flags for the statistics and gas metering.

You can run:

```bash
wasmedge --enable-all-statistics hello.wasm
```

The output will be:

```bash
Hello WasmEdge!
[2021-12-09 16:03:33.261] [info] ====================  Statistics  ====================
[2021-12-09 16:03:33.261] [info]  Total execution time: 268266 ns
[2021-12-09 16:03:33.261] [info]  Wasm instructions execution time: 251610 ns
[2021-12-09 16:03:33.261] [info]  Host functions execution time: 16656 ns
[2021-12-09 16:03:33.261] [info]  Executed wasm instructions count: 20425
[2021-12-09 16:03:33.261] [info]  Gas costs: 20425
[2021-12-09 16:03:33.261] [info]  Instructions per second: 81177218
[2021-12-09 16:03:33.261] [info] =======================   End   ======================
```

#### Execute with `gas-limit` enabled

The CLI supports `--gas-limit` flags for controlling the execution costs.

For giving sufficient gas as the example, you can run:

```bash
wasmedge --enable-all-statistics --gas-limit 20425 hello.wasm
```

The output will be:

```bash
Hello WasmEdge!
[2021-12-09 16:03:33.261] [info] ====================  Statistics  ====================
[2021-12-09 16:03:33.261] [info]  Total execution time: 268266 ns
[2021-12-09 16:03:33.261] [info]  Wasm instructions execution time: 251610 ns
[2021-12-09 16:03:33.261] [info]  Host functions execution time: 16656 ns
[2021-12-09 16:03:33.261] [info]  Executed wasm instructions count: 20425
[2021-12-09 16:03:33.261] [info]  Gas costs: 20425
[2021-12-09 16:03:33.261] [info]  Instructions per second: 81177218
[2021-12-09 16:03:33.261] [info] =======================   End   ======================
```

For giving insufficient gas as the example, you can run:

```bash
wasmedge --enable-all-statistics --gas-limit 20 hello.wasm
```

The output will be:

```bash
Hello WasmEdge!
[2021-12-23 15:19:06.690] [error] Cost exceeded limit. Force terminate the execution.
[2021-12-23 15:19:06.690] [error]     In instruction: ref.func (0xd2) , Bytecode offset: 0x00000000
[2021-12-23 15:19:06.690] [error]     At AST node: expression
[2021-12-23 15:19:06.690] [error]     At AST node: element segment
[2021-12-23 15:19:06.690] [error]     At AST node: element section
[2021-12-23 15:19:06.690] [error]     At AST node: module
[2021-12-23 15:19:06.690] [info] ====================  Statistics  ====================
[2021-12-23 15:19:06.690] [info]  Total execution time: 0 ns
[2021-12-23 15:19:06.690] [info]  Wasm instructions execution time: 0 ns
[2021-12-23 15:19:06.690] [info]  Host functions execution time: 0 ns
[2021-12-23 15:19:06.690] [info]  Executed wasm instructions count: 21
[2021-12-23 15:19:06.690] [info]  Gas costs: 20
```

### Call a WebAssembly function compiled from Rust

The [add](https://github.com/second-state/wasm-learning/tree/master/cli/add) program is written in Rust and contains an exported `add()` function. You can compile it into WebAssembly and use `wasmedge` to call the `add()` function. In this example, you will see how it is done from the CLI. It is often used when you embed WasmEdge into another host application, and need to call a WASM function from the host.

You will need to have the [Rust compiler](https://github.com/second-state/rust-examples/blob/main/README.md#prerequisites) installed, and then use the following command to build the WASM bytecode file from the Rust source code.

```bash
cargo build --target wasm32-wasip1 --release
```

You can execute `wasmedge` in reactor mode to invoke the `add()` function with two `i32` integer input parameters.

```bash
wasmedge --reactor add.wasm add 2 2
```

The output will be:

```bash
4
```

### Call a WebAssembly function written in WAT

We created the hand-written [fibonacci.wat](https://github.com/WasmEdge/WasmEdge/raw/master/examples/wasm/fibonacci.wat) and used the [wat2wasm](https://webassembly.github.io/wabt/demo/wat2wasm/) tool to convert it into the `fibonacci.wasm` WebAssembly program. It exported a `fib()` function which takes a single `i32` integer as the input parameter. We can execute `wasmedge` in reactor mode to invoke the exported function.

You can run:

```bash
wasmedge --reactor fibonacci.wasm fib 10
```

The output will be:

```bash
89
```

### JavaScript examples

Using WasmEdge as a high-performance, secure, extensible, easy-to-deploy, and [Kubernetes-compliant](https://github.com/second-state/wasmedge-containers-examples) JavaScript runtime is possible. There is no need to build a JavaScript app. You need to download the WasmEdge JavaScript runtime for Node.js.

- [Download the wasmedge_quickjs.wasm file here](https://github.com/second-state/wasmedge-quickjs/releases/download/v0.5.0-alpha/wasmedge_quickjs.wasm)
- [Download the modules.zip file here](https://github.com/second-state/wasmedge-quickjs/releases/download/v0.5.0-alpha/modules.zip) and then unzip it into the current folder as `./modules/`

```bash
wget https://github.com/second-state/wasmedge-quickjs/releases/download/v0.5.0-alpha/wasmedge_quickjs.wasm
wget https://github.com/second-state/wasmedge-quickjs/releases/download/v0.5.0-alpha/modules.zip
unzip modules.zip
```

Take a simple Javascript file for example. Save the following code as `hello.js`:

```javascript
args = args.slice(1);
print('Hello', ...args);
```

You can run:

```bash
wasmedge --dir .:. wasmedge_quickjs.wasm hello.js 1 2 3
```

The output will be:

```bash
Hello 1 2 3
```

For image classification, use the [QuickJS WASI-NN example](../../develop/javascript/tensorflow.md) with the TensorFlow Lite backend.

## Docker images for the CLI tools

The [DockerSlim examples](../../develop/deploy/kubernetes/docker-slim.md) use tags published for older WasmEdge releases. For current container setup options, see [Run WasmEdge with Docker](../../develop/deploy/docker_wasm.md).
