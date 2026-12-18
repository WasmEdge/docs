---
sidebar_position: 3
---

# The AoT Compiler

After [installation](../install.md#install), users can execute the `wasmedge compile` command.

The usage of the `wasmedge compile` command will be:

```bash
$ wasmedge compile -h
USAGE
   wasmedge compile [OPTIONS] [--] WASM WASM_SO

...
```

The `wasmedge compile` command can compile WebAssembly into native machine code (i.e., the AOT compiler). For the pure WebAssembly, the `wasmedge` tool will execute the WASM in interpreter mode. After compiling with the `wasmedge compile` AOT compiler, the `wasmedge` tool can execute the WASM in AOT mode with the `--run-mode=aot` option, which is much faster.

## Options

The options of the `wasmedge compile` command are as follows.

1. `-h|--help`: Show command help and exit. Unknown options still cause an error.
2. _(Optional)_ `--log-level`: Set logging level. Valid values: `off`, `trace`, `debug`, `info`, `warning`, `error`, `fatal`. Default is `info`. Available since `0.19.0`.
3. _(Optional)_ `--dump`: Dump the LLVM IR to `wasm.ll` and `wasm-opt.ll`.
4. _(Optional)_ `--interruptible`: Generate the binary which supports interruptible execution.
   - By default, the AOT-compiled WASM not supports [interruptions in asynchronous executions](../../embed/c/reference/0.12.x#async).
5. _(Optional)_ Statistics information:
   - By default, the AOT-compiled WASM does not support all statistics even if the options are turned on when running the `wasmedge` tool.
   - Use `--enable-time-measuring` to generate code for enabling time-measuring statistics in execution.
   - Use `--enable-gas-measuring` to generate code for enabling the statistics of gas measuring in execution.
   - Use `--enable-instruction-count` to generate code for enabling the statistics of counting WebAssembly instructions.
   - Or use `--enable-all-statistics` to generate code for enabling all of the statistics.
6. _(Optional)_ `--generic-binary`: Generate the generic binary of the current host CPU architecture.
7. _(Optional)_ WebAssembly proposals:
   - Use `--wasm-1` to set the compilation environment as WASM 1.0 standard. This standard includes the following proposals:
     - [Import/Export of Mutable Globals](https://github.com/WebAssembly/mutable-global)
   - Use `--wasm-2` to set the compilation environment as WASM 2.0 standard. This standard includes the WASM 1.0 and following proposals:
     - [Non-Trapping Float-to-Int Conversions](https://github.com/WebAssembly/nontrapping-float-to-int-conversions)
     - [Sign-Extension Operators](https://github.com/WebAssembly/sign-extension-ops)
     - [Multi-value](https://github.com/WebAssembly/multi-value)
     - [Bulk Memory Operations](https://github.com/WebAssembly/bulk-memory-operations)
     - [Reference Types](https://github.com/WebAssembly/reference-types)
     - [Fixed-width SIMD](https://github.com/webassembly/simd)
   - Use `--wasm-3` to set the compilation environment as WASM 3.0 standard (Currently default since 0.16.0). This standard includes the WASM 2.0 and following proposals:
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
   - Use `--enable-wide-arithmetic` to enable the [Wide Arithmetic](../wasmedge/extensions/wide-arithmetic.md) proposal (Default `OFF`). Available since `0.19.0`.
   - Use `--enable-all` to enable ALL proposals above.
8. _(Optional)_ `--optimize`: Select the LLVM optimization level.
   - Use `--optimize LEVEL` to set the optimization level. The `LEVEL` should be one of `0`, `1`, `2`, `3`, `s`, or `z`.
   - The default value will be `2`, which means `O2`.
9. Input WASM file (`/path/to/wasm/file`).
   - Use `--enable-wat` to read a core module in the WebAssembly text format with the experimental WAT loader. Available since `0.19.0`, in the builds with the `WASMEDGE_BUILD_WAT` CMake option (Default `ON`).
10. Output path (`/path/to/output/file`).
    - By default, the `wasmedge compile` command will output the [universal WASM format](#output-format-universal-wasm).
    - If the specific file extension (`.so` on Linux, `.dylib` on MacOS, and `.dll` on Windows) is assigned in the output path, the `wasmedge compile` command will output the [shared library format](#output-format-shared-library).

## Example

We created the hand-written [fibonacci.wat](https://github.com/WasmEdge/WasmEdge/raw/master/examples/wasm/fibonacci.wat) and used the [wat2wasm](https://webassembly.github.io/wabt/demo/wat2wasm/) tool to convert it into the `fibonacci.wasm` WebAssembly program. Take it, for example. It exported a `fib()` function, which takes a single `i32` integer as the input parameter.

You can run:

```bash
wasmedge compile fibonacci.wasm fibonacci_aot.wasm
```

or:

```bash
wasmedge compile fibonacci.wasm fibonacci_aot.so # On Linux.
```

The output will be:

```bash
[2022-09-09 14:22:10.540] [info] compile start
[2022-09-09 14:22:10.541] [info] verify start
[2022-09-09 14:22:10.542] [info] optimize start
[2022-09-09 14:22:10.547] [info] codegen start
[2022-09-09 14:22:10.552] [info] output start
[2022-09-09 14:22:10.600] [info] compile done
```

Then you can execute the output file with `wasmedge` in AOT mode and measure the execution time:

```bash
time wasmedge --run-mode=aot --reactor fibonacci_aot.wasm fib 30
```

The output will be:

```bash
1346269

real    0m0.029s
user    0m0.012s
sys     0m0.014s
```

Then you can compare it with the interpreter mode:

```bash
time wasmedge --reactor fibonacci.wasm fib 30
```

The output shows that the AOT-compiled WASM is much faster than the interpreter mode:

```bash
1346269

real    0m0.442s
user    0m0.427s
sys     0m0.012s
```

<!-- prettier-ignore -->
:::note
The AOT binary version is bumped in WasmEdge `0.19.0`. The AOT-compiled WASM files generated by the older WasmEdge versions should be recompiled.
:::

## Output Format: Universal WASM

By default, the `wasmedge compile` AOT compiler tool could wrap the AOT-compiled native binary into a custom section in the origin WASM file. We call this the universal WASM binary format.

This AOT-compiled WASM file is compatible with any WebAssembly runtime. However, when this WASM file is executed by the WasmEdge runtime in the AOT run mode, WasmEdge will extract the native binary from the custom section and execute it in AOT mode. In the other run modes (the default is interpreter), the custom section is ignored and the WASM is executed as a normal WASM file.

```bash
wasmedge compile app.wasm app_aot.wasm
wasmedge --run-mode=aot app_aot.wasm
```

## Output Format: Shared Library

Users can assign the shared library extension for the output files (`.so` on Linux, `.dylib` on MacOS, and `.dll` on Windows) to generate the shared library output format output.

This AOT-compiled WASM file is only for WasmEdge use and cannot be used by other WebAssembly runtimes.

```bash
wasmedge compile app.wasm app_aot.so
wasmedge --run-mode=aot app_aot.so
```

<!-- prettier-ignore -->
:::note
The shared library format is only loadable in the AOT run mode. Executing it without `--run-mode=aot` will fail in loading.
:::
