---
sidebar_position: 1
---

# 用 C 调用 Wasm 函数

本指南将编译一个原生 C 宿主程序，加载 Wasm 模块并调用其导出的 `fib` 函数。如果你想把自己的 C 程序编译成 WebAssembly，请参阅[用 C 开发 Wasm 应用](../../develop/c/hello_world.md)。

## 编译并运行 C 宿主程序 {#quick-start-guide-for-the-wasmedge-runner}

在 Linux 或 macOS 上[安装 WasmEdge](../../start/install.md)，并准备好 C 编译器、`curl` 和 [WABT](https://github.com/WebAssembly/wabt)。将 `WASMEDGE_PREFIX` 设为包含 `include` 和 `lib` 的安装目录。下面使用当前用户的默认安装位置。

下载文本格式的模块，并将其转换为 Wasm 二进制文件。

```bash
WASMEDGE_PREFIX="$HOME/.wasmedge"
curl -fL https://raw.githubusercontent.com/WasmEdge/WasmEdge/{{ wasmedge_version }}/examples/wasm/fibonacci.wat -o fibonacci.wat
wat2wasm fibonacci.wat -o fibonacci.wasm
```

将以下宿主程序保存为 `host.c`。它创建虚拟机，向模块传入一个整数，再读取返回值。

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

将宿主程序与 WasmEdge 动态库链接，然后运行。

```bash
cc host.c -I"$WASMEDGE_PREFIX/include" -L"$WASMEDGE_PREFIX/lib" \
  -Wl,-rpath,"$WASMEDGE_PREFIX/lib" -lwasmedge -o host
./host fibonacci.wasm
```

示例模块将 `fib(0)` 和 `fib(1)` 都定义为 1。预期输出如下。

```text
fib(32) = 3524578
```

## 接下来的集成任务 {#examples}

- [链接动态库或静态库](library.md)。
- [向模块提供宿主函数](host_function.md)，或[传递外部引用](externref.md)。
- [运行多个 Wasm 模块](multiple_modules.md)，或[加载运行时插件](../use-case/plugin/c_sdk.md)。
- [查阅当前 C API 参考](reference/latest.md)，或[从 0.17.2 升级到 0.18.0](reference/upgrade_to_0.18.0.md)。

## 以 AOT 模式编译并运行模块 {#quick-start-guide-for-the-wasmedge-aot-compiler}

若要提前编译同一个模块，请将以下程序保存为 `compiler.c`。此步骤需要支持 AOT 的 WasmEdge。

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

从 0.17.0 起，宿主需要选择 AOT 模式才能加载已编译的代码。在 `host.c` 调用 `WasmEdge_VMCreate` 的上一行插入以下语句。

```c
WasmEdge_ConfigureSetRunMode(config, WasmEdge_RunMode_AOT);
```

重新编译宿主，再运行编译好的模块。预期结果相同，均为 `fib(32) = 3524578`。

```bash
cc host.c -I"$WASMEDGE_PREFIX/include" -L"$WASMEDGE_PREFIX/lib" \
  -Wl,-rpath,"$WASMEDGE_PREFIX/lib" -lwasmedge -o host
./host fibonacci_aot.wasm
```

## 按版本查阅 C API 参考 {#api-references}

请选择与所链接的运行时对应的 API 参考。各动态库版本见 [ABI 兼容性表](reference/latest.md#abi-compatibility)。

- [0.18.1](reference/latest.md)
- [0.17.2](reference/0.17.x.md)
- [0.16.3](reference/0.16.x.md)
- [0.15.1](reference/0.15.x.md)
- [0.14.1](reference/0.14.x.md)
- [0.13.5](reference/0.13.x.md)
- [0.12.1](reference/0.12.x.md)
- [0.11.2](reference/0.11.x.md)
- [0.10.1](reference/0.10.x.md)
- [0.9.1](reference/0.9.x.md)
