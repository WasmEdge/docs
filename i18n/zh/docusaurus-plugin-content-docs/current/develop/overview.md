---
sidebar_position: 1
---

# 编写 WebAssembly 应用

如果你编写的程序将在 **WasmEdge 里运行**，可以按应用的语言选择教程。

| 语言 | 第一个应用 |
| --- | --- |
| Rust | [配置 Rust 工具链](rust/setup.md)，然后[编译并运行 Rust 模块](rust/hello_world.md)。 |
| Go | 使用[标准 Go 编译器](/develop/go/native-go-wasi)或 [TinyGo](go/hello_world.md) 编译 WASI 程序。 |
| C / C++ | [用 Emscripten 编译并运行 C 程序](c/hello_world.md)。 |
| JavaScript | [在 WasmEdge 中用 QuickJS 运行脚本](javascript/hello_world.md)。 |

运行第一个程序后，可以尝试[用 Rust 提供 HTTP 服务](rust/http_service/server.md)、[在 C 中使用套接字](c/networking.md)或[加载 JavaScript 模块](javascript/modules.md)。

如果你正在编写用来**加载并调用 Wasm 模块**的宿主应用，请选择[对应语言的宿主 SDK](../embed/overview.md)。如果已经有应用可运行，请参阅[运行时快速入门](../start/cli-quickstart.md)或[容器和 Kubernetes 指南](deploy/intro.md)。
