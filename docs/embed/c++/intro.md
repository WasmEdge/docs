---
sidebar_position: 1
---

# Call a Wasm function from C++

A C++ host can include the WasmEdge C API header and link against the WasmEdge shared library. The program below calls the exported `fib` function and prints its return value.

## Quick start guide {#quick-start-guide}

On Linux or macOS, install a C++ compiler, [install WasmEdge](../../start/install.md), and [prepare the sample fibonacci.wasm](../c/intro.md#quick-start-guide-for-the-wasmedge-runner) using the first command block in the C guide. Set `WASMEDGE_PREFIX` to the installation directory that contains the `include` and `lib` folders.

Save this program as `example.cpp`.

```cpp
#include <iostream>
#include <string>
#include <wasmedge/wasmedge.h>

int main(int argc, char **argv) {
  const bool aot = argc == 3 && std::string(argv[1]) == "--aot";
  if (argc != 2 && !aot) {
    std::cerr << "Usage: example [--aot] module.wasm\n";
    return 1;
  }

  WasmEdge_ConfigureContext *config = WasmEdge_ConfigureCreate();
  if (aot) {
    WasmEdge_ConfigureSetRunMode(config, WasmEdge_RunMode_AOT);
  }
  WasmEdge_VMContext *vm = WasmEdge_VMCreate(config, nullptr);
  WasmEdge_String function = WasmEdge_StringCreateByCString("fib");
  WasmEdge_Value input = WasmEdge_ValueGenI32(32);
  WasmEdge_Value output;
  WasmEdge_Result result = WasmEdge_VMRunWasmFromFile(
      vm, argv[argc - 1], function, &input, 1, &output, 1);

  if (WasmEdge_ResultOK(result)) {
    std::cout << "fib(32) = " << WasmEdge_ValueGetI32(output) << '\n';
  } else {
    std::cerr << WasmEdge_ResultGetMessage(result) << '\n';
  }

  WasmEdge_StringDelete(function);
  WasmEdge_VMDelete(vm);
  WasmEdge_ConfigureDelete(config);
  return WasmEdge_ResultOK(result) ? 0 : 1;
}
```

Compile and run the host. For a default per-user installation:

```bash
WASMEDGE_PREFIX="$HOME/.wasmedge"
c++ -std=c++11 example.cpp -I"$WASMEDGE_PREFIX/include" -L"$WASMEDGE_PREFIX/lib" \
  -Wl,-rpath,"$WASMEDGE_PREFIX/lib" -lwasmedge -o example
./example fibonacci.wasm
```

The sample module defines `fib(0)` and `fib(1)` as 1. Expect `fib(32) = 3524578`.

## Run the compiled module in AOT mode {#quick-start-guide-in-aot-compiler}

With an AOT-enabled WasmEdge installation, compile the module and pass `--aot` to the same host. The host uses `WasmEdge_ConfigureSetRunMode` to select AOT execution before creating its VM.

```bash
"$WASMEDGE_PREFIX/bin/wasmedge" compile fibonacci.wasm fibonacci_aot.wasm
./example --aot fibonacci_aot.wasm
```

Expect the same output, `fib(32) = 3524578`. See the [C API reference](../c/reference/latest.md) for other functions you can call from C++.
