---
sidebar_position: 2
---

# WasmEdge 插件

对于那些过于重而难以编译成 WebAssembly的工作负载，将它们构建成本机主机函数是更好的选择。为了满足 WebAssembly 运行时的可移植性，WasmEdge 引入了插件机制，使主机函数可以加载和传输。

WasmEdge 的插件机制是一种扩展主机模块的简便方法，用户可以通过插件从由 WasmEdge 官方发布或其他开发人员发布的共享库中加载和实例化主机函数。

## 官方插件

下表列出 [WasmEdge 0.18.1 发布版本](https://github.com/WasmEdge/WasmEdge/releases/tag/0.18.1)提供的预编译插件。请选择匹配操作系统和处理器架构的软件包。`install.sh` 支持其中一部分插件，详情请参阅[安装说明](../../install.md)。

| Plug-in | Description | Platform Support | Guest Language Support | Build From Source |
|---------|-------------|------------------|------------------------|-------------------|
| [WASI-Crypto](https://github.com/WebAssembly/wasi-crypto) | APIs that a runtime can expose to WebAssembly modules in order to perform cryptographic operations and key management. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | [Rust](https://crates.io/crates/wasi-crypto) | [Steps](../../../contribute/source/plugin/wasi_crypto.md) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(OpenVINO backend)](../../../develop/rust/wasinn/openvino.md) | AI inference using OpenVINO models. | `ubuntu20.04 (x86_64)` | [Rust](https://crates.io/crates/wasi-nn), JavaScript | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-openvino-backend) |
| WASI-NN OpenVINO GenAI backend | Generative AI inference with OpenVINO GenAI. | `ubuntu20.04 (x86_64)` | | [Steps](../../../contribute/source/plugin/wasi_nn.md) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(Pytorch backend)](../../../develop/rust/wasinn/pytorch.md) | AI inference using Pytorch models. | `manylinux_2_28 (x86_64)`<br/>`ubuntu20.04 (x86_64)` | [Rust](https://crates.io/crates/wasi-nn), JavaScript | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-pytorch-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(TensorFlow-Lite backend)](../../../develop/rust/wasinn/tensorflow_lite.md) | AI inference using TensorFlow-Lite models. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | [Rust](https://crates.io/crates/wasi-nn), JavaScript | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-tensorflow-lite-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(GGML backend)](../../../develop/rust/wasinn/llm_inference.md) | AI inference using LLM interfaces. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64, aarch64)`<br/>`darwin (x86_64, arm64)`<br/>`windows (x86_64)` | [Rust](https://github.com/second-state/wasmedge-wasi-nn) | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-llamacpp-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(Piper backend)](../../../develop/rust/wasinn/piper.md) | AI inference using Piper models. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)` | [Rust](https://github.com/second-state/wasmedge-wasi-nn) | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-piper-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(Whisper backend)](../../../develop/rust/wasinn/whisper.md) | AI inference using Whisper models. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | [Rust](https://github.com/second-state/wasmedge-wasi-nn) | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-whisper-backend) |
| WASI-NN BitNet backend | BitNet inference with TL1 on Arm and TL2 on x86. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)` | | [Steps](../../../contribute/source/plugin/wasi_nn.md) |
| WASI-NN MLX backend | MLX inference on Apple silicon. | `darwin_24 (arm64)` | | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-mlx-backend) |
| [WasmEdge-FFmpeg](/contribute/source/plugin/wasmedge_ffmpeg/) | FFmpeg-based audio and video processing for WebAssembly applications. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | Rust | [Steps](/contribute/source/plugin/wasmedge_ffmpeg/) |
| [WasmEdge-Image](../../../contribute/source/plugin/image.md) | A native library to manipulate images for AI inference tasks. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | [Rust](https://crates.io/crates/wasmedge_tensorflow_interface) (0.3.0) | [Steps](../../../contribute/source/plugin/image.md) |
| [WasmEdge-OpenCVMini](/contribute/source/plugin/wasmedge_opencvmini/) | A subset of OpenCV utility functions for image/video pre- and post-processing in AI workloads. | `darwin_24 (arm64)` | Rust | [Steps](/contribute/source/plugin/wasmedge_opencvmini/) |
| [WasmEdge-StableDiffusion](/contribute/source/plugin/wasmedge_stablediffusion/) | Image generation and inference using Stable Diffusion models. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | Rust | [Steps](/contribute/source/plugin/wasmedge_stablediffusion/) |
| [WasmEdge-Tensorflow](../../../contribute/source/plugin/tensorflow.md) | A native library for inferring TensorFlow models. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | [Rust](https://crates.io/crates/wasmedge_tensorflow_interface) (0.3.0) | [Steps](../../../contribute/source/plugin/tensorflow.md) |
| [WasmEdge-TensorflowLite](../../../contribute/source/plugin/tensorflowlite.md) | A native library for inferring TensorFlow-Lite models. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | [Rust](https://crates.io/crates/wasmedge_tensorflow_interface) (0.3.0) | [Steps](../../../contribute/source/plugin/tensorflowlite.md) |
| WasmEdge-zlib | zlib compression and decompression for WebAssembly applications. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)` | Rust | [Steps](/contribute/source/plugin/wasmedge_zlib/) |
| [Wasm-BPF](/contribute/source/plugin/wasm_bpf/) | eBPF program development and execution for WebAssembly applications. | `manylinux_2_28 (x86_64)`<br/>`ubuntu20.04 (x86_64)` | Rust | [Steps](/contribute/source/plugin/wasm_bpf/) |

WASI-Logging 已内置于运行时。WASI-HTTP、WASI-Poll 和 OCR 可以从 [WasmEdge 0.18.1 源码](https://github.com/WasmEdge/WasmEdge/tree/0.18.1/plugins)构建。历史版本用户可参考 [WasmEdge-Process](../../../contribute/source/plugin/process.md) 和 [Rustls](../../../contribute/source/plugin/rusttls.md) 说明。
