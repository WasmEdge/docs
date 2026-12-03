---
sidebar_position: 1
---

# Contribute to WasmEdge

The Cloud Native Computing Foundation (CNCF) hosts [WasmEdge as a Sandbox project](https://www.cncf.io/projects/wasmedge-runtime/). Choose a first contribution based on what you want to improve.

| I want to… | Start here |
| --- | --- |
| Fix a bug or improve the runtime | [Find an issue](contribute.md#find-an-issue), [build WasmEdge from source](source/build_from_src.md), then [run the relevant tests](test.md). |
| Improve a guide or translation | Pick a page and use its edit link. Follow the [documentation style guide](../start/style_guide.md), [preview the site locally](https://github.com/WasmEdge/docs#setting-up-the-docs-locally), and [submit the edit](https://github.com/WasmEdge/docs/blob/main/CONTRIBUTING.md). |
| Report a problem | Search [existing issues](https://github.com/WasmEdge/WasmEdge/issues), then [describe your environment and the steps that reproduce the problem](contribute.md#ask-for-help). For a documentation problem, [open a docs issue](https://github.com/WasmEdge/docs/issues). |
| Help other users | [Join the community](community.md) to answer a question or take part in a project meeting. |
| Write a runtime plug-in | [Learn how plug-ins are loaded](plugin/intro.md), choose [C](plugin/develop_plugin_c.md), [C++](plugin/develop_plugin_cpp.md) or [Rust](plugin/develop_plugin_rustsdk.md), then [test the plug-in](plugin/test_plugin.md). |

## Submit your first change {#contribution-flow}

When you pick an issue, leave a comment describing what you plan to change. For runtime code, build and test the affected feature locally. For documentation, preview the page and check its links. Use the [pull request checklist](contribute.md#pull-request-checklist) before requesting review.

### Sign off your commits {#signing-off-on-commits-developer-certificate-of-origin}

Use `git commit -s` to add a `Signed-off-by` line with your name and email. This certifies your contribution under the [Developer Certificate of Origin](https://developercertificate.org/).

## Find a project {#ideas-for-contributions}

Browse [good first issues](https://github.com/WasmEdge/WasmEdge/labels/good%20first%20issue), [issues that need help](https://github.com/WasmEdge/WasmEdge/labels/help%20wanted), or the [project roadmap](https://github.com/WasmEdge/WasmEdge/blob/master/docs/ROADMAP.md).

## Runtime maintenance

Explore [runtime internals](internal.md), [fuzz testing](fuzzing.md), the [installer](installer.md) and [installer v2](installer_v2.md), and the [release process](release.md). If you want to build a particular configuration, see the [build options and plug-in list](source/build_from_src.md).

## Mentoring

WasmEdge maintainers can provide mentoring for WasmEdge, WebAssembly, C++, Rust, compiler, etc. If you are interested in fixing one open issue, just let us know by commenting under the issue. WasmEdge maintainers will reply to your question in time.

Besides the regular GitHub issues, the WasmEdge project will participate in some open source mentoring projects like [Google Summer of Code (GSoC)](https://summerofcode.withgoogle.com/), [Google Season of Docs (GSoD)](https://developers.google.com/season-of-docs), [LFX Mentorship](https://mentorship.lfx.linuxfoundation.org/#projects_all), and [Open Source Promotion Plan (OSPP)](https://summer-ospp.ac.cn/). Join our [Discord server](https://discord.gg/U4B5sFTkFc) or follow [@realwasmedge](https://twitter.com/realwasmedge) on Twitter to get alerts on the application details.
