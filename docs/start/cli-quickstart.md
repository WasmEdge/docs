---
sidebar_label: Run a Wasm file
description: Run your first WebAssembly program with the WasmEdge CLI and find the commands for your next task.
---

# Run a Wasm file with the CLI

If you already have a WASI command-line application, open a terminal in the directory containing the file and run `wasmedge app.wasm`, replacing `app.wasm` with your filename. To try it with a working example, follow the steps below.

## Run your first program

1. [Install WasmEdge for your operating system](install.md), then run this command in your terminal. It prints the runtime version.

   ```console
   wasmedge --version
   ```

2. Download [hello.wasm](https://github.com/second-state/rust-examples/releases/latest/download/hello.wasm) and open a terminal in its directory. This example is already compiled.

3. Run the program.

   ```console
   wasmedge hello.wasm
   ```

   Expected output:

   ```text
   Hello WasmEdge!
   ```

## Choose your next CLI task

| I want to… | Where to go |
| --- | --- |
| Pass arguments, make a directory available to Wasm, or set an environment variable | [CLI options for arguments, `--dir`, and `--env`](build-and-run/cli.md#options) |
| Call a function exported by a module | [Run a function with `--reactor`](build-and-run/run.md) |
| Run an application that requires a plug-in | [Use a plug-in with the CLI](use-plugins.md) |
| Compile a module ahead of time and run the result | [Compile and run in AOT mode](build-and-run/aot.md) |
| Inspect a module's imports, exports, or sections | [Inspect a module with `wasmedge parse`](build-and-run/parse.md) |
| Check whether a module is valid | [Validate a module with `wasmedge validate`](build-and-run/validate.md) |
| Check whether imports can be resolved | [Link a module with `wasmedge instantiate`](build-and-run/instantiate.md) |
| Look up another flag or diagnose a runtime error | [CLI reference](build-and-run/cli.md) · [Troubleshooting guide](troubleshooting_guide.md) |
