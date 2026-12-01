---
sidebar_position: 4
---

# 组件模型

WASM 的组件模型将大幅改善 WASM 模块的可重用性和可组合性。它将允许一个 WASM 模块更好地访问其他模块和系统，包括操作系统的 API（例如网络功能）。

WasmEdge 0.18 支持加载和验证组件，包括异步组件类型。要启用实验性的组件模型并验证组件二进制文件，请运行：

```bash
wasmedge validate --enable-component component.wasm
```

组件执行功能仍在开发中。WasmEdge 已实现同步的 `canon lift` 和 `canon lower`。详情见 [0.18.0 发布说明](https://github.com/WasmEdge/WasmEdge/releases/tag/0.18.0)及[组件模型跟踪议题](https://github.com/WasmEdge/WasmEdge/issues/4236)。
