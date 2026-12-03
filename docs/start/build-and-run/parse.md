---
sidebar_position: 5
---

# `wasmedge parse` CLI

After [installation](https://wasmedge.org/docs/start/install#install), users can execute the `wasmedge parse` command.

The `wasmedge parse` command loads a WebAssembly module and displays a detailed summary of its structure, including all sections defined in the binary (types, imports, functions, globals, exports, code, memory, tables, and custom sections). It is useful for inspecting WASM modules without executing them.

```bash
$ wasmedge parse -h
USAGE
   wasmedge parse [OPTIONS] [--] WASM_OR_SO

...
```

## Options

The options of the `wasmedge parse` command are as follows.

1. `-h|--help`: Show command help and exit. Unknown options still cause an error.
2. _(Optional)_ `--log-level`: Set logging level. Valid values: `off`, `trace`, `debug`, `info`, `warning`, `error`, `fatal`. Default is `info`.
3. _(Optional)_ `--forbidden-plugin`: List of plugins to ignore.
4. _(Optional)_ WebAssembly proposals:
   - Use `--wasm-1` to set the environment as WASM 1.0 standard. This standard includes the following proposals:
      - [Import/Export of Mutable Globals](https://github.com/WebAssembly/mutable-global)
   - Use `--wasm-2` to set the environment as WASM 2.0 standard. This standard includes the WASM 1.0 and following proposals:
      - [Non-Trapping Float-to-Int Conversions](https://github.com/WebAssembly/nontrapping-float-to-int-conversions)
      - [Sign-Extension Operators](https://github.com/WebAssembly/sign-extension-ops)
      - [Multi-value](https://github.com/WebAssembly/multi-value)
      - [Bulk Memory Operations](https://github.com/WebAssembly/bulk-memory-operations)
      - [Reference Types](https://github.com/WebAssembly/reference-types)
      - [Fixed-width SIMD](https://github.com/webassembly/simd)
   - Use `--wasm-3` to set the environment as WASM 3.0 standard (Currently default since 0.16.0). This standard includes the WASM 2.0 and following proposals:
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
   - The parser accepts `--enable-component`, but `wasmedge parse` displays sections for core modules only.
   - Use `--enable-all` to enable ALL proposals above.
5. Input WASM file (`/path/to/wasm/file`).
   - In upstream development builds with the [experimental WAT loader](https://github.com/WasmEdge/WasmEdge/commit/c90782a9a297ea37e069aaf545569b67a6e4f940) enabled at build time (`WASMEDGE_BUILD_WAT=ON`), pass `--enable-wat` to read a core module in text format. WasmEdge 0.18.1 requires a binary input.

## Output

The `wasmedge parse` command prints a structured summary of the WASM binary, organized by section:

- **Type** — Function signatures (parameter and return types).
- **Import** — Imported functions, memories, tables, and globals with their source module and name.
- **Function** — Locally defined functions with their type signature index.
- **Global** — Global variables with type, mutability, and initializer expression.
- **Export** — Exported functions, globals, memories, and tables.
- **Code** — Code segments with byte sizes for each function.
- **Custom** — Custom sections such as the `name` section, which maps indices to human-readable names.

If a `name` custom section is present in the WASM binary, function and global names will be displayed alongside their indices throughout the output.

## Example

We created the hand-written [parse_example.wat](https://github.com/WasmEdge/WasmEdge/raw/master/examples/wasm/parse_example.wat) and used the [wat2wasm](https://webassembly.github.io/wabt/demo/wat2wasm/) tool to convert it into the `parse_example.wasm` WebAssembly program. It contains imports, multiple function signatures, globals with initializers, and a `name` custom section.

You can run:

```bash
wat2wasm --debug-names parse_example.wat -o parse_example.wasm
wasmedge parse parse_example.wasm
```

The output will be:

```text
parse_example.wasm:  file format wasm 0x1

Section Details:

Type[4]:
 - type[0] (i32, i32) -> i32, i32
 - type[1] (i32) -> nil
 - type[2] () -> nil
 - type[3] (i32, i32) -> i32
Import[5]:
 - func[0] sig=1 <imported_func> <- env.log
 - memory[0] pages: initial=1 max=10 <- env.memory
 - table[0] <- env.table
 - global[0] i32 mutable=1 <imported_g_mut> <- env.g_mut
 - global[1] i32 mutable=0 <imported_g_const> <- env.g_const
Function[4]:
 - func[1] sig=2 <nop_func>
 - func[2] sig=3 <add_func>
 - func[3] sig=0 <swap_func>
 - func[4] sig=1 <call_import>
Global[6]:
 - global[2] i32 mutable=0 <g_i32> - init i32=42
 - global[3] i64 mutable=0 <g_i64> - init i64=100
 - global[4] f32 mutable=0 <g_f32> - init f32=3.14
 - global[5] f64 mutable=0 <g_f64> - init f64=2.718
 - global[6] i32 mutable=1 <g_mut_local> - init i32=0
 - global[7] i32 mutable=0 <g_from_import> - init global.get 1
Export[12]:
 - global[2] -> "g_i32"
 - global[3] -> "g_i64"
 - global[4] -> "g_f32"
 - global[5] -> "g_f64"
 - global[6] -> "g_mut_local"
 - func[1] <nop_func> -> "nop_func"
 - func[2] <add_func> -> "add_func"
 - func[3] <swap_func> -> "swap_func"
 - func[4] <call_import> -> "call_import"
 - memory[0] -> "memory"
 - table[0] -> "table"
 - global[7] -> "g_from_import"
Code[4]:
 - func[1] size=3 <nop_func>
 - func[2] size=7 <add_func>
 - func[3] size=6 <swap_func>
 - func[4] size=6 <call_import>
Custom:
 - name: "name"
 - func[0] <imported_func>
 - func[1] <nop_func>
 - func[2] <add_func>
 - func[3] <swap_func>
 - func[4] <call_import>
 - global[0] <imported_g_mut>
 - global[1] <imported_g_const>
 - global[2] <g_i32>
 - global[3] <g_i64>
 - global[4] <g_f32>
 - global[5] <g_f64>
 - global[6] <g_mut_local>
 - global[7] <g_from_import>
```
