---
sidebar_position: 1
---

# Call a Wasm function from C

This guide builds a native C host that loads a Wasm module and calls its exported `fib` function. To compile your own C program into WebAssembly, follow [Build a Wasm application in C](../../develop/c/hello_world.md).

## Build and run the C host {#quick-start-guide-for-the-wasmedge-runner}

On Linux or macOS, [install WasmEdge](../../start/install.md) and have a C compiler, `curl` and [WABT](https://github.com/WebAssembly/wabt) available. Set `WASMEDGE_PREFIX` to the directory containing the installed `include` and `lib` folders. The example below uses the default per-user location.

Download the text-format module and convert it to a Wasm binary.

```bash
WASMEDGE_PREFIX="$HOME/.wasmedge"
curl -fL https://raw.githubusercontent.com/WasmEdge/WasmEdge/{{ wasmedge_version }}/examples/wasm/fibonacci.wat -o fibonacci.wat
wat2wasm fibonacci.wat -o fibonacci.wasm
```

Save the C host as `host.c`. It creates a VM, passes one integer to the module, and reads the returned integer.

```c
#include <stdio.h>
#include <wasmedge/wasmedge.h>

int main(int argc, char **argv) {
  if (argc != 2) {
    fprintf(stderr, "Usage: %s module.wasm\n", argv[0]);
    return 1;
  }

  WasmEdge_ConfigureContext *config = WasmEdge_ConfigureCreate();
  WasmEdge_VMContext *vm = WasmEdge_VMCreate(config, NULL);
  WasmEdge_String name = WasmEdge_StringCreateByCString("fib");
  WasmEdge_Value input = WasmEdge_ValueGenI32(32);
  WasmEdge_Value output;
  WasmEdge_Result result =
      WasmEdge_VMRunWasmFromFile(vm, argv[1], name, &input, 1, &output, 1);

  if (WasmEdge_ResultOK(result)) {
    printf("fib(32) = %d\n", WasmEdge_ValueGetI32(output));
  } else {
    fprintf(stderr, "%s\n", WasmEdge_ResultGetMessage(result));
  }

  WasmEdge_StringDelete(name);
  WasmEdge_VMDelete(vm);
  WasmEdge_ConfigureDelete(config);
  return WasmEdge_ResultOK(result) ? 0 : 1;
}
```

Link the host against the WasmEdge shared library, then run it.

```bash
cc host.c -I"$WASMEDGE_PREFIX/include" -L"$WASMEDGE_PREFIX/lib" \
  -Wl,-rpath,"$WASMEDGE_PREFIX/lib" -lwasmedge -o host
./host fibonacci.wasm
```

The example module defines both `fib(0)` and `fib(1)` as 1. You should see:

```text
fib(32) = 3524578
```

## Next integration tasks {#examples}

- [Link with a shared or static library](library.md).
- [Expose host functions](host_function.md) and [pass external references](externref.md).
- [Run multiple Wasm modules](multiple_modules.md) or [load a runtime plug-in](../use-case/plugin/c_sdk.md).
- [Check the current C API reference](reference/latest.md) or [upgrade from 0.18.2 to 0.19.0](reference/upgrade_to_0.19.0.md).

## Compile and run the module in AOT mode {#quick-start-guide-for-the-wasmedge-aot-compiler}

To compile the same module ahead of time, save this program as `compiler.c`. This step requires a WasmEdge build with AOT support.

```c
#include <stdio.h>
#include <wasmedge/wasmedge.h>

int main(int argc, char **argv) {
  if (argc != 3) {
    fprintf(stderr, "Usage: %s input.wasm output.wasm\n", argv[0]);
    return 1;
  }

  WasmEdge_CompilerContext *compiler = WasmEdge_CompilerCreate(NULL);
  if (compiler == NULL) {
    fprintf(stderr, "AOT compiler unavailable\n");
    return 1;
  }
  WasmEdge_Result result = WasmEdge_CompilerCompile(compiler, argv[1], argv[2]);
  WasmEdge_CompilerDelete(compiler);
  if (!WasmEdge_ResultOK(result)) {
    fprintf(stderr, "%s\n", WasmEdge_ResultGetMessage(result));
    return 1;
  }
  return 0;
}
```

```bash
cc compiler.c -I"$WASMEDGE_PREFIX/include" -L"$WASMEDGE_PREFIX/lib" \
  -Wl,-rpath,"$WASMEDGE_PREFIX/lib" -lwasmedge -o compiler
./compiler fibonacci.wasm fibonacci_aot.wasm
```

Since 0.17.0, the host must select AOT mode to load the compiled code. Insert this line immediately before `WasmEdge_VMCreate` in `host.c`:

```c
WasmEdge_ConfigureSetRunMode(config, WasmEdge_RunMode_AOT);
```

Rebuild the host and run it with the compiled module. Expect the same result, `fib(32) = 3524578`.

```bash
cc host.c -I"$WASMEDGE_PREFIX/include" -L"$WASMEDGE_PREFIX/lib" \
  -Wl,-rpath,"$WASMEDGE_PREFIX/lib" -lwasmedge -o host
./host fibonacci_aot.wasm
```

## C API references by version {#api-references}

Choose the API reference that matches the runtime you link against. See the [ABI compatibility table](reference/latest.md#abi-compatibility) for shared library versions.

- [0.19.0](reference/latest.md)
- [0.18.2](reference/0.18.x.md)
- [0.17.2](reference/0.17.x.md)
- [0.16.3](reference/0.16.x.md)
- [0.15.1](reference/0.15.x.md)
- [0.14.1](reference/0.14.x.md)
- [0.13.5](reference/0.13.x.md)
- [0.12.1](reference/0.12.x.md)
- [0.11.2](reference/0.11.x.md)
- [0.10.1](reference/0.10.x.md)
- [0.9.1](reference/0.9.x.md)
