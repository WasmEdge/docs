---
sidebar_position: 2
---

# WasmEdge Plug-ins

For those workloads which are too heavy to compile into WebAssembly, it would be more appropriate to build them into native host functions. To satisfy the portability of WebAssembly runtime, WasmEdge introduced the plug-in mechanism to make the host functions loadable and portable.

The plug-in mechanism for WasmEdge is an easy way to extend the host modules from loadable shared libraries. With the plug-ins, users can load and instantiate the host functions from the shared libraries released by WasmEdge official or even by other developers.

## Official Released Plug-ins

The table lists the plug-in archives published with [WasmEdge 0.18.1](https://github.com/WasmEdge/WasmEdge/releases/tag/0.18.1). Match the platform tag and architecture to your system. See the [installation guide](../../install.md#install-wasmedge-with-plug-ins) for the subset supported by `install.sh`.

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
| WASI-NN BitNet backend | BitNet inference with TL1 on Arm and TL2 on x86. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)` | | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-bitnet-backend) |
| WASI-NN MLX backend | MLX inference on Apple silicon. | `darwin_24 (arm64)` | | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-mlx-backend) |
| [WasmEdge-FFmpeg](../../../contribute/source/plugin/wasmedge_ffmpeg.md) | FFmpeg-based audio and video processing for WebAssembly applications. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | Rust | [Steps](../../../contribute/source/plugin/wasmedge_ffmpeg.md) |
| [WasmEdge-Image](../../../contribute/source/plugin/image.md) | A native library to manipulate images for AI inference tasks. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | [Rust](https://crates.io/crates/wasmedge_tensorflow_interface) (0.3.0) | [Steps](../../../contribute/source/plugin/image.md) |
| [WasmEdge-OpenCVMini](../../../contribute/source/plugin/wasmedge_opencvmini.md) | A subset of OpenCV utility functions for image/video pre- and post-processing in AI workloads. | `darwin_24 (arm64)` | Rust | [Steps](../../../contribute/source/plugin/wasmedge_opencvmini.md) |
| [WasmEdge-StableDiffusion](../../../contribute/source/plugin/wasmedge_stablediffusion.md) | Image generation and inference using Stable Diffusion models. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | Rust | [Steps](../../../contribute/source/plugin/wasmedge_stablediffusion.md) |
| [WasmEdge-Tensorflow](../../../contribute/source/plugin/tensorflow.md) | A native library for inferring TensorFlow models. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | [Rust](https://crates.io/crates/wasmedge_tensorflow_interface) (0.3.0) | [Steps](../../../contribute/source/plugin/tensorflow.md) |
| [WasmEdge-TensorflowLite](../../../contribute/source/plugin/tensorflowlite.md) | A native library for inferring TensorFlow-Lite models. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)`<br/>`darwin_24 (x86_64, arm64)` | [Rust](https://crates.io/crates/wasmedge_tensorflow_interface) (0.3.0) | [Steps](../../../contribute/source/plugin/tensorflowlite.md) |
| WasmEdge-zlib | zlib compression and decompression for WebAssembly applications. | `manylinux_2_28 (x86_64, aarch64)`<br/>`ubuntu20.04 (x86_64)` | Rust | [Steps](../../../contribute/source/plugin/wasmedge_zlib.md) |
| [Wasm-BPF](../../../contribute/source/plugin/wasm_bpf.md) | eBPF program development and execution for WebAssembly applications. | `manylinux_2_28 (x86_64)`<br/>`ubuntu20.04 (x86_64)` | Rust | [Steps](../../../contribute/source/plugin/wasm_bpf.md) |

WASI-Logging is bundled with the runtime. For WASI-HTTP, WASI-Poll and OCR, use the [WASI-HTTP](../../../contribute/source/plugin/wasi_http.md), [WASI-Poll](../../../contribute/source/plugin/wasi_poll.md) and [OCR](../../../contribute/source/plugin/wasmedge_ocr.md) source build instructions.

For older releases, see the [WasmEdge-Process](../../../contribute/source/plugin/process.md) and [Rustls](../../../contribute/source/plugin/rusttls.md) guides.
