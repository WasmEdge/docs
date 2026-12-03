---
sidebar_position: 1
---

# Use WasmEdge with containers and Kubernetes

Choose the tool you use to start your workload. If you maintain the host or cluster, the same guides show where to enable WasmEdge.

| Tool | Where to start |
| --- | --- |
| [Docker](docker_wasm.md) | Run WasmEdge inside a Linux container, or use an existing Docker Desktop installation with the Wasm feature enabled. |
| [Podman](podman.md) | Run a WASI image with Podman. Check which WasmEdge-enabled crun binary your host provides. |
| [crun](oci-runtime/crun.md) | Enable WasmEdge in the OCI runtime used by Podman, containerd, or CRI-O. |
| [Kubernetes](kubernetes/overview.md) | Deploy a Pod to a prepared cluster or configure the runtime on your nodes. |

## With containerd-shim

A containerd shim connects containerd to WasmEdge. To configure a host yourself, [install the runwasi shim and run a test image with containerd](cri-runtime/containerd.md). For a cluster, continue to the [Kubernetes setup guide](kubernetes/overview.md).

![containerd starting workloads through a runtime shim](containerd.png)

## With crun

Check for `+WASM:wasmedge` in the output of `crun --version`. The [crun guide](oci-runtime/crun.md) covers packaged and source-built runtimes. After configuring crun, [run a WASI image with Podman](podman.md) or connect crun to [containerd](cri-runtime/containerd-crun.md) or [CRI-O](cri-runtime/crio-crun.md).

## With youki

If your OCI runtime is youki, [build it with WasmEdge support and run the sample image](oci-runtime/youki.md).

![Kubernetes using WasmEdge through the container runtime](kubernetes.png)

## Examples we covered

Use the [WASI command example](https://github.com/second-state/wasmedge-containers-examples/blob/main/simple_wasi_app.md) to check the program's output. For a long-running workload, use the [HTTP server example](https://github.com/second-state/wasmedge-containers-examples/blob/main/http_server_wasi_app.md) and send a request to check that the server responds.
