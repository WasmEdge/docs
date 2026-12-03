---
sidebar_position: 1
---

# 为 WasmEdge 做贡献

云原生计算基金会（CNCF）托管了 [WasmEdge 沙盒项目](https://www.cncf.io/projects/wasmedge-runtime/)。根据你想改善的内容选择第一项贡献。

| 我想做什么 | 从这里开始 |
| --- | --- |
| 修复错误或改进运行时 | [选择一个议题](contribute.md#find-an-issue)，[从源码构建 WasmEdge](source/build_from_src.md)，然后[运行相关测试](test.md)。 |
| 改进指南或翻译 | 选择一个页面并点击编辑链接。参阅[文档风格指南](../start/style_guide.md)，[在本地预览网站](https://github.com/WasmEdge/docs#setting-up-the-docs-locally)，然后按[文档仓库的贡献说明](https://github.com/WasmEdge/docs/blob/main/CONTRIBUTING.md)提交修改。 |
| 报告问题 | 先搜索[已有议题](https://github.com/WasmEdge/WasmEdge/issues)，再[说明环境和复现步骤](contribute.md#ask-for-help)。如果是文档问题，请[在文档仓库提交议题](https://github.com/WasmEdge/docs/issues)。 |
| 帮助其他用户 | [加入社区](community.md)，回答问题或参加项目会议。 |
| 编写运行时插件 | 先[了解插件如何加载](plugin/intro.md)，选择 [C](plugin/develop_plugin_c.md)、[C++](plugin/develop_plugin_cpp.md) 或 [Rust](plugin/develop_plugin_rustsdk.md)，最后[测试插件](plugin/test_plugin.md)。 |

## 提交第一次修改 {#contribution-flow}

选定议题后，留言说明你计划做的修改。如果修改运行时，请在本地构建并测试受影响的功能。如果修改文档，请预览页面并检查链接。请求审核前，可参阅[拉取请求检查清单](contribute.md#pull-request-checklist)。

### 为提交添加签署信息 {#signing-off-on-commits-developer-certificate-of-origin}

使用 `git commit -s` 添加带有姓名与电子邮件地址的 `Signed-off-by` 行，表明该贡献符合[开发者原创证明](https://developercertificate.org/)。

## 寻找感兴趣的任务 {#ideas-for-contributions}

浏览[适合新人的议题](https://github.com/WasmEdge/WasmEdge/labels/good%20first%20issue)、[需要协助的议题](https://github.com/WasmEdge/WasmEdge/labels/help%20wanted)或[项目路线图](https://github.com/WasmEdge/WasmEdge/blob/master/docs/ROADMAP.md)。

## 维护运行时

进一步了解[运行时内部结构](internal.md)、[模糊测试](fuzzing.md)、[安装程序](installer.md)和[发布流程](release.md)。如需构建特定配置，请参阅[构建选项与插件列表](source/build_from_src.md)。

## 导师指导 {#mentoring}

在感兴趣的议题中说明需要哪些指导。你也可以通过[社区渠道](community.md)了解指导项目，包括 [LFX Mentorship](https://mentorship.lfx.linuxfoundation.org/)。
