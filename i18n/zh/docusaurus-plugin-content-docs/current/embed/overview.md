---
sidebar_position: 1
---

# 在应用程序中嵌入 WasmEdge

如果你的应用程序需要加载 WebAssembly 模块并调用其中的函数，这个应用程序就是**宿主**。请按宿主使用的语言选择指南。如果你要编写将被编译为 `.wasm` 文件的代码，请参阅[开发 Wasm 应用](../develop/overview.md)。

| 宿主语言 | 入门指南 |
| --- | --- |
| C | [用 C 调用 Wasm 函数、链接运行时并检查结果](c/intro.md) |
| C++ | [在 C++ 中通过 C API 调用 WasmEdge](c++/intro.md) |
| Go | [配置 Go SDK](go/intro.md)，然后[在 Go 中运行 Wasm 应用](go/app.md) |
| Rust | [配置 Rust SDK](rust/intro.md)，然后[在 Rust 中运行 Wasm 应用](rust/app.md) |

## 常见集成任务

- [让 Wasm 模块调用 C 宿主函数](c/host_function.md)。
- 在 Go 或 Rust 宿主与模块之间[传递字符串等复杂数据](data/intro.md)，或[从 C 传入外部引用](c/externref.md)。
- 通过 [C API](use-case/plugin/c_sdk.md)、[Go SDK](use-case/plugin/go_sdk.md) 或 [Rust SDK](use-case/plugin/rust_sdk.md) 加载运行时插件。
- [使用 witc 开发组件接口](witc.md)。
- 查看如何为[数据库函数](use-case/libsql.md)和[服务端渲染](use-case/ssr-modern-ui.md)嵌入 Wasm。

![宿主应用通过 WasmEdge SDK 运行 Wasm 模块](embed_arch.png)
