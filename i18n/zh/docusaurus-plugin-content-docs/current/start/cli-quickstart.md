---
sidebar_label: 运行 Wasm 文件
description: 用 WasmEdge 命令行运行第一个 WebAssembly 程序，并查找后续任务所需的命令。
---

# 用命令行运行 Wasm 文件

如果你已经有一个 WASI 命令行程序，请在文件所在目录打开终端，运行 `wasmedge app.wasm`，并将 `app.wasm` 替换为实际文件名。也可以按照以下步骤试运行一个示例程序。

## 运行第一个程序

1. [根据操作系统安装 WasmEdge](install.md)，然后在终端运行以下命令，查看运行时版本。

   ```console
   wasmedge --version
   ```

2. 下载 [hello.wasm](https://github.com/second-state/rust-examples/releases/latest/download/hello.wasm)，在文件所在目录打开终端。这个示例已经编译好了。

3. 运行程序。

   ```console
   wasmedge hello.wasm
   ```

   预期输出：

   ```text
   Hello WasmEdge!
   ```

## 选择下一项命令行任务

| 我想做什么 | 对应文档 |
| --- | --- |
| 传递参数、映射目录或设置环境变量 | [命令行参数、`--dir` 和 `--env`](build-and-run/cli.md#选项) |
| 调用模块导出的函数 | [用 `--reactor` 运行函数](build-and-run/run.md) |
| 运行依赖插件的应用 | [在命令行使用插件](use-plugins.md) |
| 提前编译模块并运行编译结果 | [编译并以 AOT 模式运行](build-and-run/aot.md) |
| 查看模块的导入、导出和各个段 | [用 `wasmedge parse` 查看模块结构](/start/build-and-run/parse) |
| 检查模块是否有效 | [用 `wasmedge validate` 验证模块](/start/build-and-run/validate) |
| 检查能否解析导入项 | [用 `wasmedge instantiate` 实例化模块](/start/build-and-run/instantiate) |
| 查找其他选项或诊断运行错误 | [CLI 参考](build-and-run/cli.md) · [故障排查](troubleshooting_guide.md) |
