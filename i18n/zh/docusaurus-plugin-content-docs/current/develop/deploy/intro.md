---
sidebar_position: 1
---

# 在容器和 Kubernetes 中使用 WasmEdge

按启动工作负载的工具选择指南。如果你负责维护宿主机或集群，也可以从这些入口找到启用 WasmEdge 的步骤。

| 工具 | 适用任务 |
| --- | --- |
| [Docker](docker_wasm.md) | 在 Linux 容器中运行 WasmEdge，或使用现有 Docker Desktop 安装中已启用的 Wasm 功能。 |
| [Podman](podman.md) | 用 Podman 运行 WASI 镜像，并检查宿主机上的 crun 是否支持 WasmEdge。 |
| [crun](oci-runtime/crun.md) | 为 Podman、containerd 或 CRI-O 使用的 OCI 运行时启用 WasmEdge。 |
| [Kubernetes](kubernetes/overview.md) | 在已配置的集群中部署 Pod，或在节点上配置运行时。 |

## 使用 containerd shim {#with-containerd-shim}

containerd 通过 shim 调用 WasmEdge。要配置宿主机，请[安装 runwasi shim 并用 containerd 运行测试镜像](cri-runtime/containerd.md)。要配置集群，请参阅 [Kubernetes 指南](kubernetes/overview.md)。

![containerd 通过运行时 shim 启动工作负载](containerd.png)

## 使用 crun {#with-crun}

在 `crun --version` 的输出中查找 `+WASM:wasmedge`。[crun 指南](oci-runtime/crun.md)介绍如何安装发行版的软件包或从源码构建。配置后可以[用 Podman 运行 WASI 镜像](podman.md)，或将 crun 接入 [containerd](cri-runtime/containerd-crun.md) 或 [CRI-O](cri-runtime/crio-crun.md)。

## 使用 youki {#with-youki}

如果你的 OCI 运行时是 youki，可以[构建支持 WasmEdge 的 youki 并运行示例镜像](oci-runtime/youki.md)。

![Kubernetes 通过容器运行时调用 WasmEdge](kubernetes.png)

## 验证工作负载 {#examples-we-covered}

通过 [WASI 命令行示例](https://github.com/second-state/wasmedge-containers-examples/blob/main/simple_wasi_app.md)检查程序输出。要检查长期运行的服务，可以运行 [HTTP 服务器示例](https://github.com/second-state/wasmedge-containers-examples/blob/main/http_server_wasi_app.md)并发送请求，确认服务能够响应。
