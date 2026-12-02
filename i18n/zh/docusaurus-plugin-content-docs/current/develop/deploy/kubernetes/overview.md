---
sidebar_position: 0
---

# 在 Kubernetes 中使用 WasmEdge

## 在已配置的集群中运行工作负载

先确认集群使用哪种 WasmEdge 运行时。如果集群使用 RuntimeClass，可以通过 `kubectl get runtimeclass` 查看可用名称，并将集群管理员提供的名称填入 Pod 的 `spec.runtimeClassName`。

在类似 [K3s 示例](k3s.md#run-a-simple-webassembly-app)的配置中，类名为 `wasmedge`。运行示例 Pod，检查状态是否变为 `Completed`，再用 `kubectl logs wasi-demo` 阅读程序的输出。如果集群的 crun 通过注解选择 WasmEdge，请使用 [containerd + crun 的 Pod 示例](kubernetes-containerd-crun.md#a-simple-webassembly-app)或 [CRI-O + crun 的 Pod 示例](kubernetes-cri-o.md#a-simple-webassembly-app)。

## 在集群节点上启用 WasmEdge

按工作节点使用的容器运行时选择配置指南。

| 环境 | 配置节点运行时 |
| --- | --- |
| K3s | [安装 WasmEdge shim 并检查 RuntimeClass](k3s.md#install-the-containerd-shim-wasmedge)。 |
| containerd 和 runwasi | [安装 shim](../cri-runtime/containerd.md)，然后[注册 Kubernetes 运行时处理程序](kubernetes-containerd-runwasi.md#configure-containerd-and-kubernetes-for-wasmedge-runtime)。 |
| containerd 和 crun | [配置 containerd 和 crun](../cri-runtime/containerd-crun.md)，然后[部署示例 Pod](kubernetes-containerd-crun.md)。 |
| CRI-O 和 crun | [配置 CRI-O 和 crun](../cri-runtime/crio-crun.md)，然后[部署示例 Pod](kubernetes-cri-o.md)。 |

设置完成后，运行相应的 Pod 示例，检查节点是否能实际执行工作负载。
