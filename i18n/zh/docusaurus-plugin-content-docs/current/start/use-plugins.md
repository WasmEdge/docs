---
sidebar_label: 在命令行使用插件
description: 选择并安装 WasmEdge 插件，再运行需要该插件的 WebAssembly 应用。
---

# 在命令行使用插件

WasmEdge 插件为 Wasm 应用提供可以调用的宿主函数。在运行 WasmEdge 的机器上安装插件，再将应用的 `.wasm` 文件作为参数传给命令行工具。WasmEdge 启动时会从插件搜索路径加载插件。

## 为应用选择插件

先查看应用要求的插件或后端。例如，加载 GGUF 模型的聊天程序需要 **WASI-NN GGML** 后端。请从[官方插件目录](wasmedge/extensions/plugins.md#官方插件)查看兼容性表，核对安装参数、运行时版本、平台和依赖项。每套 WasmEdge 安装只选择一个 WASI-NN 后端。

## 运行一个小型文本生成示例

1. 在受支持的 Linux 或 macOS 机器上，先检查 [GGML 后端的依赖项](install.md#带有-ggml-后端的-wasi-nn-插件)，然后安装 WasmEdge 和 GGML 后端。以下命令使用当前用户的默认安装目录。

   ```bash
   curl -sSf https://raw.githubusercontent.com/WasmEdge/WasmEdge/master/utils/install.sh | bash -s -- --plugins wasi_nn-ggml
   source "$HOME/.wasmedge/env"
   wasmedge --version
   ```

2. 确认版本信息中出现 `(plugin "wasi_nn")`。在同一目录中下载预编译的 LlamaEdge 文本生成程序和约 1.2 MB 的 GGUF 测试模型。

   ```bash
   curl -fLO https://github.com/LlamaEdge/LlamaEdge/releases/download/0.29.0/llama-simple.wasm
   curl -fLO https://huggingface.co/ggml-org/models/resolve/main/tinyllamas/stories260K.gguf
   ```

3. 在该目录运行示例。`--nn-preload` 将模型交给 GGML 后端，并指定应用使用的别名 `default`。程序接着会尝试续写提示词，最多生成 8 个词元。

   ```bash
   wasmedge --dir .:. --nn-preload default:GGML:AUTO:stories260K.gguf \
     llama-simple.wasm --prompt "Once upon a time" --ctx-size 512 --n-predict 8 --n-gpu-layers 0
   ```

   程序会打印 `[Answer]:`，接着输出模型生成的文本。例如，`Once upon a time` 的续写可能是 `, there was a little girl`。看见生成的文本，即可确认 Wasm 应用已经成功调用插件完成推理。

## 应用无法使用插件时

- **命令行工具找不到插件或无法识别插件选项。** 运行 `wasmedge --version`，查看运行时版本下方列出的插件名称，确认当前终端使用了装有插件的那套 WasmEdge。Linux 或 macOS 的当前用户默认安装目录下，插件位于 `~/.wasmedge/plugin/`。如果使用了自定义位置，请将 `WASMEDGE_PLUGIN_PATH` 设为插件动态库所在的目录，再次运行应用。
- **缺少动态库。** 通过[官方插件目录](wasmedge/extensions/plugins.md#官方插件)核对插件要求的操作系统、CPU 架构、运行时版本和依赖项。
- **应用无法打开模型。** 核对 GGUF 文件名与 `--nn-preload` 参数中的文件名，并确认运行命令时的工作目录包含下载的文件。

要在自己的 C 宿主程序中加载已有插件，请参阅[用 C API 加载插件](../embed/use-case/plugin/c_sdk.md)。要编写新的原生插件，请参阅[开发 WasmEdge 插件](../contribute/plugin/intro.md)。
