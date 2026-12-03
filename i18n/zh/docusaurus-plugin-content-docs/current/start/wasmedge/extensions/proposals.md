---
sidebar_position: 1
---

# WebAssembly 提案

## 标准的 WebAssembly 功能

下表列出 WasmEdge 0.18.x 支持的标准 WebAssembly 功能和可选[提案](https://github.com/WebAssembly/proposals)，仅在开发版本中可用的功能已单独标注。

| 提案 | WasmEdge CLI 标志 | WasmEdge C API 枚举 | 默认开启 | 解释器模式 | AOT 模式 |
| --- | --- | --- | --- | --- | --- |
| [可变全局变量的导入/导出][] | `--disable-import-export-mut-globals` | `WasmEdge_Proposal_ImportExportMutGlobals` | ✓（自 `0.8.2`） | ✓ | ✓ |
| [非陷阱浮点数到整数转换][] | `--disable-non-trap-float-to-int` | `WasmEdge_Proposal_NonTrapFloatToIntConversions` | ✓（自 `0.8.2`） | ✓ | ✓ |
| [符号扩展操作][] | `--disable-sign-extension-operators` | `WasmEdge_Proposal_SignExtensionOperators` | ✓（自 `0.8.2`） | ✓ | ✓ |
| [多值返回][] | `--disable-multi-value` | `WasmEdge_Proposal_MultiValue` | ✓（自 `0.8.2`） | ✓ | ✓ |
| [引用类型][] | `--disable-reference-types` | `WasmEdge_Proposal_ReferenceTypes` | ✓（自 `0.8.2`） | ✓ | ✓ |
| [批量内存操作][] | `--disable-bulk-memory` | `WasmEdge_Proposal_BulkMemoryOperations` | ✓（自 `0.8.2`） | ✓ | ✓ |
| [固定宽度 SIMD][] | `--disable-simd` | `WasmEdge_Proposal_SIMD` | ✓（自 `0.9.0`） | ✓（自 `0.8.2`） | ✓（自 `0.8.2`） |
| [尾调用][] | `--disable-tail-call` | `WasmEdge_Proposal_TailCall` | ✓（自 `0.16.0`） | ✓（自 `0.10.0`） | ✓（自 `0.10.0`） |
| [扩展常量表达式][] | `--disable-extended-const` | `WasmEdge_Proposal_ExtendedConst` | ✓（自 `0.16.0`） | ✓（自 `0.10.0`） | ✓（自 `0.10.0`） |
| [类型化函数引用][] | `--disable-function-reference` | `WasmEdge_Proposal_FunctionReferences` | ✓（自 `0.16.0`） | ✓（自 `0.14.0`） | ✓（自 `0.14.0`） |
| [垃圾回收][] | `--disable-gc` | `WasmEdge_Proposal_GC` | ✓（自 `0.16.0`） | ✓（自 `0.14.0`） | ✓（自 `0.15.0`） |
| [多内存][] | `--disable-multi-memory` | `WasmEdge_Proposal_MultiMemories` | ✓（自 `0.16.0`） | ✓（自 `0.9.1`） | ✓（自 `0.9.1`） |
| [宽松 SIMD][] | `--disable-relaxed-simd` | `WasmEdge_Proposal_RelaxSIMD` | ✓（自 `0.16.0`） | ✓（自 `0.14.1`） | ✓（自 `0.14.1`） |
| [异常处理][] | `--disable-exception-handling` | `WasmEdge_Proposal_ExceptionHandling` | ✓（自 `0.16.0`） | ✓（自 `0.14.0`） | ✓（自 `0.18.0`） |
| [Memory64][] | `--disable-memory64` | `WasmEdge_Proposal_Memory64` | ✓（自 `0.17.0`） | ✓（自 `0.17.0`） | ✓（自 `0.17.0`） |
| [线程][] | `--enable-threads` | `WasmEdge_Proposal_Threads` |  | ✓（自 `0.10.1`） | ✓（自 `0.10.1`） |
| [宽位算术][] | `--enable-wide-arithmetic` | `WasmEdge_Proposal_WideArithmetic` |  | ✓（开发版本） | ✓（开发版本） |
| [组件模型][] | `--enable-component` | `WasmEdge_Proposal_Component` |  | [实验性支持](../component_model.md) |  |

从 0.18.0 起，WasmEdge 共享库也实现了 [WebAssembly C 和 C++ API][]（`wasm.h` 和 `wasm.hh`），可与 [WasmEdge C API](../../../embed/c/intro.md) 一同使用。

[可变全局变量的导入/导出]: https://github.com/WebAssembly/mutable-global
[非陷阱浮点数到整数转换]: https://github.com/WebAssembly/nontrapping-float-to-int-conversions
[符号扩展操作]: https://github.com/WebAssembly/sign-extension-ops
[多值返回]: https://github.com/WebAssembly/multi-value
[引用类型]: https://github.com/WebAssembly/reference-types
[批量内存操作]: https://github.com/WebAssembly/bulk-memory-operations
[固定宽度 SIMD]: https://github.com/webassembly/simd
[尾调用]: https://github.com/WebAssembly/tail-call
[多内存]: https://github.com/WebAssembly/multi-memory
[扩展常量表达式]: https://github.com/WebAssembly/extended-const
[线程]: https://github.com/webassembly/threads
[组件模型]: https://github.com/WebAssembly/component-model
[异常处理]: https://github.com/WebAssembly/exception-handling
[类型化函数引用]: https://github.com/WebAssembly/function-references
[垃圾回收]: https://github.com/WebAssembly/gc
[宽松 SIMD]: https://github.com/WebAssembly/relaxed-simd
[Memory64]: https://github.com/WebAssembly/memory64
[宽位算术]: https://github.com/WebAssembly/wide-arithmetic
[WebAssembly C 和 C++ API]: https://github.com/WebAssembly/wasm-c-api

## WASI 提案

WasmEdge 提供以下宿主接口。其套接字函数扩展了 `wasi_snapshot_preview1`，包括 `sock_open` 和 `sock_open_v2`。

| 提案 | 平台支持 |
| --- | --- |
| [Sockets][] | Linux（x86_64、aarch64）和 macOS（x86_64、arm64），自 `0.10.0` 起 |
| [Crypto][] | Linux（x86_64、aarch64），自 `0.10.1` 起。macOS（x86_64、arm64），自 `0.13.0` 起 |
| [Logging][] | Linux（x86_64、aarch64）和 macOS（x86_64、arm64），自 `0.13.0` 起 |
| [机器学习（wasi-nn）][] | Linux 和 macOS，具体架构取决于所选后端 |
| [proxy-wasm][] | Linux x86_64（解释器），自 `0.8.2` 起。macOS x86_64（解释器），自 `0.11.2` 起 |

各平台提供的 WASI-NN 后端请参阅[插件列表](plugins.md)。TensorFlow Lite 使用 WASI-NN，TensorFlow 则使用[独立的 TensorFlow 插件](../../../develop/rust/wasinn/tf_plugin.md)。

[Sockets]: https://github.com/WasmEdge/WasmEdge/blob/0.18.1/lib/host/wasi/wasimodule.cpp
[Logging]: https://github.com/WebAssembly/wasi-logging
[Crypto]: https://github.com/WebAssembly/wasi-crypto
[机器学习（wasi-nn）]: https://github.com/WebAssembly/wasi-nn
[proxy-wasm]: https://github.com/proxy-wasm/spec
