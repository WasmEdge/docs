---
sidebar_position: 2
---

# Deploy with crun

如果 Podman、containerd 或 CRI-O 将通过 crun 启动 Wasm 工作负载，请在宿主机上配置 crun。先确认所用程序支持 WasmEdge，再通过实际启动容器的工具运行示例。

## Fedora Platform

在 Fedora 上，软件包名称和安装路径取决于发行版版本。请先阅读 [Fedora 安装指南](../../../start/getting-started/quick_start_redhat.md#安装)。如果软件包安装了单独的 `crun-wasm` 程序，请检查该程序并将它的路径传给 Podman。

支持 WasmEdge 的程序会在功能列表中列出 `+WASM:wasmedge`，如下例所示。

```bash
crun -v
# Output
crun version 1.7.2
commit: 0356bf4aff9a133d655dc13b1d9ac9424706cac4
rundir: /run/user/501/crun
spec: 1.0.0
+SYSTEMD +SELINUX +APPARMOR +CAP +SECCOMP +EBPF +CRIU +LIBKRUN +WASM:wasmedge +YAJL
```

[通过 Podman 运行示例](../podman.md)，或在宿主机上配置 [containerd](../cri-runtime/containerd-crun.md) 或 [CRI-O](../cri-runtime/crio-crun.md)。

## Other Linux Platforms

### Quick start

The [GitHub repo](https://github.com/second-state/wasmedge-containers-examples/) contains scripts and GitHub Actions for running our example apps on CRI-O.

- Simple WebAssembly example [Quick start](https://github.com/second-state/wasmedge-containers-examples/blob/main/crio/README.md) | [Github Actions](https://github.com/second-state/wasmedge-containers-examples/blob/main/.github/workflows/crio.yml)
- HTTP service example [Quick start](https://github.com/second-state/wasmedge-containers-examples/blob/main/crio/http_server/README.md) | [Github Actions](https://github.com/second-state/wasmedge-containers-examples/blob/main/.github/workflows/crio-server.yml)

### Prerequisites

1. 确认已[安装 WasmEdge](../../../start/install.md#安装)

2. Build and configure crun with WasmEdge support

For now, the easiest approach is just built it yourself from source. First, let's ensure that `crun` dependencies are installed on your Ubuntu 20.04. For other Linux distributions, please [see here](https://github.com/containers/crun#readme).

```bash
sudo apt update
sudo apt install -y make git gcc build-essential pkgconf libtool \
    libsystemd-dev libprotobuf-c-dev libcap-dev libseccomp-dev libyajl-dev \
    go-md2man libtool autoconf python3 automake
```

Next, configure, build, and install a `crun` binary with WasmEdge support.

```bash
git clone https://github.com/containers/crun
cd crun
./autogen.sh
./configure --with-wasmedge
make
sudo make install
```
