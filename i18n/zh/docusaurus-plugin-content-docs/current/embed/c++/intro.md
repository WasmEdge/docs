---
sidebar_position: 1
---

# 在 C++ 中调用 Wasm 函数

C++ 宿主程序可以引入 WasmEdge C API 头文件并链接 WasmEdge 共享库。下面的程序调用模块导出的 `fib` 函数并输出返回值。

## 快速入门 {#quick-start-guide}

在 Linux 或 macOS 上安装 C++ 编译器并[安装 WasmEdge](../../start/install.md)，然后使用 [C 指南的第一组命令生成示例 fibonacci.wasm](../c/intro.md#quick-start-guide-for-the-wasmedge-runner)。将 `WASMEDGE_PREFIX` 设为包含 `include` 和 `lib` 文件夹的安装目录。

将下面的程序保存为 `example.cpp`。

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

编译并运行宿主程序。以下命令使用当前用户的默认安装目录。

```bash
WASMEDGE_PREFIX="$HOME/.wasmedge"
c++ -std=c++11 example.cpp -I"$WASMEDGE_PREFIX/include" -L"$WASMEDGE_PREFIX/lib" \
  -Wl,-rpath,"$WASMEDGE_PREFIX/lib" -lwasmedge -o example
./example fibonacci.wasm
```

示例模块将 `fib(0)` 和 `fib(1)` 定义为 1，预期输出为 `fib(32) = 3524578`。

## 以 AOT 模式运行编译后的模块 {#quick-start-guide-in-aot-compiler}

使用支持 AOT 的 WasmEdge 安装编译模块，并将 `--aot` 传给同一个宿主程序。宿主程序会在创建虚拟机前用 `WasmEdge_ConfigureSetRunMode` 选择 AOT 模式。

```bash
"$WASMEDGE_PREFIX/bin/wasmedge" compile fibonacci.wasm fibonacci_aot.wasm
./example --aot fibonacci_aot.wasm
```

预期输出同样为 `fib(32) = 3524578`。其他可以在 C++ 中调用的函数请参阅 [C API 参考](../c/reference/latest.md)。
