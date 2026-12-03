---
sidebar_position: 3
---

# Podman

Podman 可以通过支持 WasmEdge 的 crun 运行 Wasm 镜像。如果宿主机已经配置好，可以直接[运行 WASI 应用](#run-a-simple-wasi-app)。

## Fedora 平台 {#fedora-platform}

### 安装 Podman 和 WasmEdge {#install-podman-and-wasmedge}

[安装 Fedora 提供的 Podman、WasmEdge 和 crun 软件包](../../start/getting-started/quick_start_redhat.md)。检查接下来要传给 Podman 的运行时程序。例如，若发行版将其安装为 `/usr/bin/crun-wasm`，请运行 `/usr/bin/crun-wasm --version`，并在输出中查找 `+WASM:wasmedge`。

### 在 Fedora 上运行 WASI 应用 {#run-a-simple-wasi-app-on-fedora}

使用发行版的 `crun-wasm` 运行时，[运行 Fedora hello-world 镜像](../../start/getting-started/quick_start_redhat.md#运行独立的-wasm-应用程序)。程序应输出 `Hello WasmEdge!`。

## 其他 Linux 发行版 {#other-linux-distributions}

### 准备环境 {#prerequisites}

安装 [Podman](https://podman.io/docs/installation)、[WasmEdge](../../start/install.md) 和[支持 WasmEdge 的 crun](oci-runtime/crun.md#other-linux-platforms)。用 `--version` 运行该程序，检查输出中是否包含 `+WASM:wasmedge`。

### 运行 WASI 应用 {#run-a-simple-wasi-app}

将 `CRUN_PATH` 设为已检查的程序路径。以下示例使用 shell 的 PATH 中找到的 `crun`。

```bash
CRUN_PATH="$(command -v crun)"
podman --runtime "$CRUN_PATH" run --rm \
  --annotation module.wasm.image/variant=compat-smart \
  docker.io/wasmedge/example-wasi:latest /wasi_example_main.wasm 50000000
```

程序会输出一个随机数和命令行参数，其中包括 `50000000`。要验证长期运行的工作负载，可以[启动 HTTP 服务器并发送测试请求](../../start/getting-started/quick_start_redhat.md#运行-http-服务器)。
