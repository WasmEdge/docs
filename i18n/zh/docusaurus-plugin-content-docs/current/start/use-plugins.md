---
sidebar_label: 在命令行使用插件
description: 选择并安装 WasmEdge 插件，再运行需要该插件的 WebAssembly 应用。
---

# 在命令行使用插件

WasmEdge 插件为 Wasm 应用提供可以调用的宿主函数。在运行 WasmEdge 的机器上安装插件，再将应用的 `.wasm` 文件作为参数传给命令行工具。WasmEdge 启动时会从插件搜索路径加载插件。

## 为应用选择插件

先查看应用要求的插件或后端。例如，加载 GGUF 模型的聊天程序需要 **WASI-NN GGML** 后端。请从[官方插件目录](wasmedge/extensions/plugins.md#官方插件)查看兼容性表，核对安装参数、运行时版本、平台和依赖项。每套 WasmEdge 安装只选择一个 WASI-NN 后端。

## 运行预编译的聊天程序

1. 在受支持的 Linux 或 macOS 机器上，先检查 [GGML 后端的依赖项](install.md#带有-ggml-后端的-wasi-nn-插件)，然后安装 WasmEdge 和 GGML 后端。以下命令使用当前用户的默认安装目录。

   ```bash
   curl -sSf https://raw.githubusercontent.com/WasmEdge/WasmEdge/master/utils/install.sh | bash -s -- --plugins wasi_nn-ggml
   source "$HOME/.wasmedge/env"
   wasmedge --version
   ```

2. 确认版本信息中出现 `(plugin "wasi_nn")`。按照[大语言模型推理快速入门](../develop/rust/wasinn/llm_inference.md#quick-start)，将预编译的 `llama-chat.wasm` 和配套的 GGUF 模型下载到同一目录。在该目录运行教程中的 `wasmedge --dir .:. --nn-preload …` 命令。命令会将模型提供给 GGML 后端，并启动聊天程序。

3. 出现 `[You]:` 提示后输入问题。模型的回复表明应用已经能够调用插件。

## 应用无法使用插件时

- **命令行工具找不到插件或无法识别插件选项。** 运行 `wasmedge --version`，查看运行时版本下方列出的插件名称，确认当前终端使用了装有插件的那套 WasmEdge。Linux 或 macOS 的当前用户默认安装目录下，插件位于 `~/.wasmedge/plugin/`。如果使用了自定义位置，请将 `WASMEDGE_PLUGIN_PATH` 设为插件动态库所在的目录，再次运行应用。
- **缺少动态库。** 通过[官方插件目录](wasmedge/extensions/plugins.md#官方插件)核对插件要求的操作系统、CPU 架构、运行时版本和依赖项。
- **聊天程序无法打开模型。** 核对 GGUF 文件名与 `--nn-preload` 参数中的文件名，并确认运行命令时的工作目录包含下载的文件。

要在自己的 C 宿主程序中加载已有插件，请参阅[用 C API 加载插件](../embed/use-case/plugin/c_sdk.md)。要编写新的原生插件，请参阅[开发 WasmEdge 插件](../contribute/plugin/intro.md)。
