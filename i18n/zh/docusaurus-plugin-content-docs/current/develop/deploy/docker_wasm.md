---
sidebar_position: 2
---

# 在 Docker 中运行 Wasm

## 在 Linux 容器中运行 WasmEdge

如果你的引擎支持 Linux 容器，可以把模块和 WasmEdge 运行时打包进同一个镜像。Docker 启动容器后，镜像中的启动命令会用 `wasmedge` 执行模块。[构建示例镜像、运行并检查输出](using-wasmedge-in-docker.md#run-a-simple-webassembly-app)。

## 使用 Docker Desktop 运行 Wasm 镜像

Docker 已弃用内置的 Wasm 工作负载功能。如果你维护的版本仍提供此功能，先启用 containerd 镜像存储和 Wasm 选项，再选择 WasmEdge shim。[Docker Desktop 功能状态与设置](https://docs.docker.com/desktop/features/wasm/)。

启用后，[运行预构建的 hello-world 镜像](../../start/getting-started/quick_start_docker.md#运行独立的-wasm-应用)并检查是否输出 `Hello WasmEdge!`。要为此环境打包自己的模块，请参阅 [Docker 构建和 Compose 指南](../../start/build-and-run/docker_wasm.md)。
