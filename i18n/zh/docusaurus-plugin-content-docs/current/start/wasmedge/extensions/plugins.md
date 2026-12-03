---
sidebar_position: 2
sidebar_label: 插件兼容性
mdx:
  format: mdx
---

import Link from '@docusaurus/Link';

# WasmEdge 插件

插件为 WebAssembly 应用提供原生宿主函数。安装已有插件后，可以[从命令行运行应用](../../use-plugins.md)，也可以[在 C 宿主程序中加载插件](../../../embed/use-case/plugin/c_sdk.md)。

## 官方插件

<Link to="pathname:///docs/start/wasmedge/extensions/plugins#plug-in-compatibility" autoAddBaseUrl={false}>查看插件兼容性表（英文）</Link>，按插件名称检查安装参数、WasmEdge 版本、操作系统、CPU 架构和依赖项。表中分别列出了 0.18.1 的发布包和早期版本的平台记录，也注明了已内置、弃用或移除的插件。

<Link to="pathname:///docs/start/wasmedge/extensions/plugins#guest-apis-and-source-builds" autoAddBaseUrl={false}>查看各插件的功能、应用端语言和源码构建指南（英文）</Link>。若要编写自己的插件，请参阅[插件开发指南](../../../contribute/plugin/intro.md)。

WASI-Logging 自 0.14.1 起随运行时提供。WASI-HTTP、WASI-Poll 和 OCR 可以从 [WasmEdge 0.18.1 源码](https://github.com/WasmEdge/WasmEdge/tree/0.18.1/plugins)构建。历史版本用户可参考 [WasmEdge-Process](../../../contribute/source/plugin/process.md) 和 [Rustls](../../../contribute/source/plugin/rusttls.md) 指南。
