---
sidebar_position: 2
---

# Deploy with crun

Configure crun on the host if Podman, containerd, or CRI-O will use it to launch Wasm workloads. First verify that the binary has WasmEdge support. Then run a sample through the tool that will start your containers.

## Fedora Platform

On Fedora, package names and binary paths depend on the distribution release. Start with the [Fedora installation guide](../../../start/getting-started/quick_start_redhat.md#install). If your package installs a separate `crun-wasm` executable, check that executable and pass its path to Podman.

A WasmEdge-enabled build lists `+WASM:wasmedge` in its features, as in this example.

```bash
crun -v
# Output
crun version 1.7.2
commit: 0356bf4aff9a133d655dc13b1d9ac9424706cac4
rundir: /run/user/501/crun
spec: 1.0.0
+SYSTEMD +SELINUX +APPARMOR +CAP +SECCOMP +EBPF +CRIU +LIBKRUN +WASM:wasmedge +YAJL
```

[Run a sample with Podman](../podman.md), or configure [containerd](../cri-runtime/containerd-crun.md) or [CRI-O](../cri-runtime/crio-crun.md) on the host.

## Other Linux Platforms

### Quick start

The [GitHub repo](https://github.com/second-state/wasmedge-containers-examples/) contains scripts and GitHub Actions for running our example apps on CRI-O.

- Simple WebAssembly example [Quick start](https://github.com/second-state/wasmedge-containers-examples/blob/main/crio/README.md) | [Github Actions](https://github.com/second-state/wasmedge-containers-examples/blob/main/.github/workflows/crio.yml)
- HTTP service example [Quick start](https://github.com/second-state/wasmedge-containers-examples/blob/main/crio/http_server/README.md) | [Github Actions](https://github.com/second-state/wasmedge-containers-examples/blob/main/.github/workflows/crio-server.yml)

### Prerequisites

1. Make sure you have installed [WasmEdge](../../../start/install.md#install)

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
