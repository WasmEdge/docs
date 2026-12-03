---
sidebar_position: 2
sidebar_label: Plug-in compatibility
---

# WasmEdge plug-ins

A plug-in supplies native host functions to a WebAssembly application. To run an application that uses one, [install the plug-in and try it with the CLI](../../use-plugins.md). To call it from an embedded runtime, [load it from your host](../../../embed/use-case/plugin/c_sdk.md).

## Official Released Plug-ins

### Plug-in compatibility

Match the plug-in to your WasmEdge release, operating system, and CPU architecture. The package column below uses the [0.18.1 release assets](https://github.com/WasmEdge/WasmEdge/releases/tag/0.18.1). For a different release, check its [published assets](https://github.com/WasmEdge/WasmEdge/releases). The historical column records earlier platform listings and version milestones.

In the 0.18.1 column, **manylinux** means `manylinux_2_28` and **Ubuntu** means `ubuntu20.04`. macOS packages use the `darwin_24` label except for GGML, which uses `darwin`. Choose one prebuilt WASI-NN backend per installation. To combine backends, [build WASI-NN from source](../../../contribute/source/plugin/wasi_nn.md).

On Linux or macOS, pass the documented key to [the installer](../../install.md#install-wasmedge-with-plug-ins) when it supports that plug-in on your platform. **Manual** marks a key missing from the [0.18.1 installer’s accepted list](https://github.com/WasmEdge/WasmEdge/blob/0.18.1/utils/install.py). When a matching asset is available, extract its plug-in library into your installation’s plug-in directory.

| Plug-in and installer key | Prebuilt packages in 0.18.1 | Earlier platform listings and versions | Dependencies and notes |
| --- | --- | --- | --- |
| WASI-Logging<br/>`wasi_logging` | Bundled with the runtime | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.13.0`) | Bundled on all runtime platforms since `0.14.1`. Earlier packages used the installer key. |
| WASI-Crypto<br/>`wasi_crypto` | manylinux x86_64, aarch64<br/>Ubuntu x86_64<br/>macOS x86_64, arm64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>(since `0.10.1`) | The installer supports Linux x86_64 and aarch64. Download the matching archive for macOS. |
| WASI-NN OpenVINO<br/>`wasi_nn-openvino` | Ubuntu x86_64 | `Ubuntu 20.04 (x86_64)`<br/>(since `0.10.1`) | Install the [OpenVINO dependencies](../../install.md#openvino-dependencies). |
| WASI-NN PyTorch<br/>`wasi_nn-pytorch` | manylinux x86_64<br/>Ubuntu x86_64 | `manylinux2014 (x86_64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>(since `0.11.1`) | Install the [PyTorch dependencies](../../install.md#pytorch-dependencies). |
| WASI-NN TensorFlow Lite<br/>`wasi_nn-tensorflowlite` | manylinux x86_64, aarch64<br/>Ubuntu x86_64<br/>macOS x86_64, arm64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>(since `0.11.2`) | On Linux x86_64, Linux aarch64, and macOS arm64, the installer handles [TensorFlow Lite dependencies](../../install.md#tensorflow-lite-dependencies). On macOS x86_64, install the release archive manually. |
| WASI-NN GGML<br/>`wasi_nn-ggml` | manylinux x86_64, aarch64<br/>Ubuntu x86_64, aarch64<br/>macOS x86_64, arm64<br/>Windows x86_64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.13.4`) | [GGML dependencies](../../install.md#ggml-dependencies). CUDA and no-AVX packages are listed separately for Ubuntu x86_64 and Windows x86_64. |
| WASI-NN Piper<br/>`wasi_nn-piper`<br/>Manual | manylinux x86_64, aarch64<br/>Ubuntu x86_64 | `manylinux_2_28 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>(since `0.14.1`) | Install the [Piper dependencies](../../install.md#piper-dependencies). |
| WASI-NN Whisper<br/>`wasi_nn-whisper`<br/>Manual | manylinux x86_64, aarch64<br/>Ubuntu x86_64<br/>macOS x86_64, arm64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.14.1`) | — |
| WASI-NN Burn.rs (SqueezeNet)<br/>`wasi_nn_burnrs-squeezenet`<br/>Manual | No separate asset listed | `Ubuntu 20.04 (x86_64)`<br/>(since `0.14.1`) | — |
| WASI-NN Burn.rs (Whisper)<br/>`wasi_nn_burnrs-whisper`<br/>Manual | No separate asset listed | `Ubuntu 20.04 (x86_64)`<br/>(since `0.14.1`) | — |
| WasmEdge-FFmpeg<br/>`wasmedge_ffmpeg`<br/>Manual | manylinux x86_64, aarch64<br/>Ubuntu x86_64<br/>macOS x86_64, arm64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.14.0`) | — |
| WasmEdge-Image<br/>`wasmedge_image` | manylinux x86_64, aarch64<br/>Ubuntu x86_64<br/>macOS x86_64, arm64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.13.0`) | — |
| WasmEdge-LLMC<br/>`wasmedge_llmc`<br/>Manual | Removed | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>(since `0.14.1`, until `0.17.2`) | — |
| WasmEdge-OpenCVMini<br/>`wasmedge_opencvmini`<br/>Manual | macOS arm64 | `macOS (arm64)`<br/>(since `0.13.3`)<br/>`manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64)`<br/>(since `0.13.3`, until `0.17.1`) | — |
| WasmEdge-Process<br/>`wasmedge_process`<br/>Manual | Removed | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>(since `0.10.0`, until `0.17.2`) | — |
| WasmEdge-StableDiffusion<br/>`wasmedge_stablediffusion`<br/>Manual | manylinux x86_64, aarch64<br/>Ubuntu x86_64<br/>macOS x86_64, arm64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.14.1`) | CUDA 11 and 12 packages are listed separately for Ubuntu x86_64. |
| WasmEdge-TensorFlow<br/>`wasmedge_tensorflow` | manylinux x86_64, aarch64<br/>Ubuntu x86_64<br/>macOS x86_64, arm64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.13.0`) | The installer handles [TensorFlow dependencies](../../install.md#tensorflow-dependencies). |
| WasmEdge-TensorFlowLite<br/>`wasmedge_tensorflowlite` | manylinux x86_64, aarch64<br/>Ubuntu x86_64<br/>macOS x86_64, arm64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.13.0`) | The installer handles [TensorFlow Lite dependencies](../../install.md#tensorflow-lite-dependencies). |
| WasmEdge-zlib<br/>`wasmedge_zlib`<br/>Manual | manylinux x86_64, aarch64<br/>Ubuntu x86_64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.13.5`) | — |
| WASI-HTTP | No separate asset listed | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.13.0`) | — |
| WASI-Poll | No separate asset listed | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.13.0`) | — |
| Wasm-BPF<br/>`wasm_bpf` | manylinux x86_64<br/>Ubuntu x86_64 | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>(since `0.13.2`) | The installer targets Linux x86_64. |
| WasmEdge-OCR | No separate asset listed | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.13.0`) | — |
| WasmEdge-eBPF | See Wasm-BPF | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>(since `0.13.2`) | The [eBPF guide](../../../contribute/source/plugin/ebpf.md) builds the `wasm_bpf` module. No separate installer key is documented. |
| WasmEdge-rustls<br/>`wasmedge_rustls` | Deprecated | `manylinux2014 (x86_64, aarch64)`<br/>`Ubuntu 20.04 (x86_64)`<br/>`macOS (x86_64, arm64)`<br/>(since `0.13.0`, until `0.13.5`) | Earlier installation instructions covered Linux x86_64. Check the release assets for older manual installations. |
| WASI-NN BitNet (ARM TL1) | manylinux aarch64 | — | Download the matching release asset. |
| WASI-NN BitNet (x86 TL2) | manylinux x86_64<br/>Ubuntu x86_64 | — | Download the matching release asset. |
| WASI-NN MLX | macOS arm64 | — | Download the matching release asset. |
| WASI-NN OpenVINO GenAI | Ubuntu x86_64 | — | Download the matching release asset. |

### Guest APIs and source builds

| Plug-in | What it provides | Guest language | Build from source |
| --- | --- | --- | --- |
| [WASI-Logging](https://github.com/WebAssembly/wasi-logging) | Logging API for WebAssembly program to log messages. | Rust | [Steps](../../../contribute/source/plugin/wasi_logging.md) |
| [WASI-Crypto](https://github.com/WebAssembly/wasi-crypto) | APIs that a runtime can expose to WebAssembly modules in order to perform cryptographic operations and key management. | [Rust](https://crates.io/crates/wasi-crypto) | [Steps](../../../contribute/source/plugin/wasi_crypto.md) |
| WASI-NN OpenVINO GenAI backend | Generative AI inference with OpenVINO GenAI. | — | [Steps](../../../contribute/source/plugin/wasi_nn.md) |
| WASI-NN BitNet backend | BitNet inference with TL1 on Arm and TL2 on x86. | — | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-bitnet-backend) |
| WASI-NN MLX backend | MLX inference on Apple silicon. | — | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-mlx-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(OpenVINO backend)](../../../develop/rust/wasinn/openvino.md) | AI inference using OpenVINO models. | [Rust](https://crates.io/crates/wasi-nn), JavaScript | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-openvino-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(PyTorch backend)](../../../develop/rust/wasinn/pytorch.md) | AI inference using Pytorch models. | [Rust](https://crates.io/crates/wasi-nn), JavaScript | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-pytorch-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(TensorFlow-Lite backend)](../../../develop/rust/wasinn/tensorflow_lite.md) | AI inference using TensorFlow-Lite models. | [Rust](https://crates.io/crates/wasi-nn), JavaScript | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-tensorflow-lite-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(GGML backend)](../../../develop/rust/wasinn/llm_inference.md) | AI inference using LLM interfaces. | [Rust](https://github.com/second-state/wasmedge-wasi-nn) | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-llamacpp-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(Piper backend)](../../../develop/rust/wasinn/piper.md) | AI inference using Piper models. | [Rust](https://github.com/second-state/wasmedge-wasi-nn) | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-piper-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) [(Whisper backend)](../../../develop/rust/wasinn/whisper.md) | AI inference using Whisper models. | [Rust](https://github.com/second-state/wasmedge-wasi-nn) | [Steps](../../../contribute/source/plugin/wasi_nn.md#build-wasmedge-with-wasi-nn-whisper-backend) |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) Burn.rs backend (SqueezeNet) | AI inference using Squeezenet models in Burn.rs. | [Rust](https://github.com/second-state/wasmedge-wasi-nn) | — |
| [WASI-NN](https://github.com/WebAssembly/wasi-nn) Burn.rs backend (Whisper) | AI inference using Whisper models in Burn.rs. | [Rust](https://github.com/second-state/wasmedge-wasi-nn) | — |
| [WasmEdge-FFmpeg](../../../contribute/source/plugin/wasmedge_ffmpeg.md) | FFmpeg-based audio and video processing for WebAssembly applications. | Rust | [Steps](../../../contribute/source/plugin/wasmedge_ffmpeg.md) |
| [WasmEdge-Image](../../../contribute/source/plugin/image.md) | A native library to manipulate images for AI inference tasks. | [Rust](https://crates.io/crates/wasmedge_tensorflow_interface) (0.3.0) | [Steps](../../../contribute/source/plugin/image.md) |
| WasmEdge-LLMC (REMOVED) | Historical LLMC plug-in. | — | — |
| [WasmEdge-OpenCVMini](../../../contribute/source/plugin/wasmedge_opencvmini.md) | A subset of OpenCV utility functions for image/video pre- and post-processing in AI workloads. | Rust | [Steps](../../../contribute/source/plugin/wasmedge_opencvmini.md) |
| [WasmEdge-Process](../../../contribute/source/plugin/process.md) (REMOVED) | Allows WebAssembly programs to execute native commands in the host operating system. It supports passing arguments, environment variables, `STDIN`/`STDOUT` pipes, and security policies for host access. | [Rust](https://crates.io/crates/wasmedge_process_interface) | [Steps](../../../contribute/source/plugin/process.md) |
| [WasmEdge-StableDiffusion](../../../contribute/source/plugin/wasmedge_stablediffusion.md) | Image generation and inference using Stable Diffusion models. | Rust | [Steps](../../../contribute/source/plugin/wasmedge_stablediffusion.md) |
| [WasmEdge-Tensorflow](../../../contribute/source/plugin/tensorflow.md) | A native library for inferring TensorFlow models. | [Rust](https://crates.io/crates/wasmedge_tensorflow_interface) (0.3.0) | [Steps](../../../contribute/source/plugin/tensorflow.md) |
| [WasmEdge-TensorflowLite](../../../contribute/source/plugin/tensorflowlite.md) | A native library for inferring TensorFlow-Lite models. | [Rust](https://crates.io/crates/wasmedge_tensorflow_interface) (0.3.0) | [Steps](../../../contribute/source/plugin/tensorflowlite.md) |
| WasmEdge-zlib | zlib compression and decompression for WebAssembly applications. | Rust | [Steps](../../../contribute/source/plugin/wasmedge_zlib.md) |
| [WASI-HTTP](https://github.com/WebAssembly/wasi-http) | HTTP client (outgoing request) support for WebAssembly applications. | Rust | [Steps](../../../contribute/source/plugin/wasi_http.md) |
| [WASI-Poll](https://github.com/WebAssembly/wasi-poll) | Polling API for asynchronous I/O in WebAssembly applications. | Rust | [Steps](../../../contribute/source/plugin/wasi_poll.md) |
| [Wasm-BPF](../../../contribute/source/plugin/wasm_bpf.md) | eBPF program development and execution for WebAssembly applications. | Rust | [Steps](../../../contribute/source/plugin/wasm_bpf.md) |
| [WasmEdge-OCR](../../../contribute/source/plugin/wasmedge_ocr.md) | Optical character recognition for WebAssembly applications. | Rust | [Steps](../../../contribute/source/plugin/wasmedge_ocr.md) |
| [WasmEdge-eBPF](../../../contribute/source/plugin/ebpf.md) | Execute eBPF programs through the Wasm-BPF module. | Rust | [Steps](../../../contribute/source/plugin/ebpf.md) |
| [WasmEdge-rustls](../../../contribute/source/plugin/rusttls.md) (DEPRECATED) | TLS support for WebAssembly applications. | [Rust](https://crates.io/crates/wasmedge_rustls_api) | [Steps](../../../contribute/source/plugin/rusttls.md) |
