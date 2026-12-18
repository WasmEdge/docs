---
sidebar_position: 2
---

# Docker Images for Building WasmEdge

You can pull a Docker image with the following command to [build WasmEdge from source](build_from_src.md).

```bash
docker pull wasmedge/wasmedge:{tag_name}
```

## Docker Images for the CI Workflows

Images listed below are built by the [WasmEdge/devcontainer](https://github.com/WasmEdge/devcontainer) repository and used in WasmEdge CI workflows for testing and/or release since WasmEdge `0.19.0`. All of them contain preinstalled dependencies for building WasmEdge (core).

| `{tag name}` | Arch | Based OS | LLVM version | ENVs | Compatibility | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `latest` | x86_64 | Ubuntu 24.04 LTS | 18.1.3 | CC=clang, CXX=clang++ | Ubuntu 24.04+ | Latest Ubuntu LTS, the same image as `ubuntu-24.04` |
| `ubuntu-24.04` | x86_64 | Ubuntu 24.04 LTS | 18.1.3 | CC=clang, CXX=clang++ | Ubuntu 24.04+ | Ubuntu 24.04 LTS |
| `ubuntu-20.04` | x86_64, aarch64 | Ubuntu 20.04 LTS | 18 | CC=clang, CXX=clang++ | Ubuntu 20.04+ | Ubuntu 20.04 LTS |
| `manylinux_2_28` | x86_64, aarch64 | AlmaLinux 8.10 | 19.1.5 |  | Ubuntu 20.04+, CentOS 8.4+ | manylinux_2_28 for both architectures |
| `manylinux_2_28_x86_64` | x86_64 | AlmaLinux 8.10 | 19.1.5 |  | Ubuntu 20.04+, CentOS 8.4+ | `manylinux_2_28` for x86_64 |
| `manylinux_2_28_aarch64` | aarch64 | AlmaLinux 8.10 | 19.1.5 |  | Ubuntu 20.04+, CentOS 8.4+ | `manylinux_2_28` for aarch64 |

The Ubuntu images install both `clang` and `gcc`, with `clang` as the default toolchain. To build with `gcc`, set `CC=gcc` and `CXX=g++`.

Images that end with `-plugins` contain extra dependencies for building plugins.

| `{tag name}` | Arch | Based OS | LLVM version | Base Image |
| --- | --- | --- | --- | --- |
| `ubuntu-24.04-plugins` | x86_64 | Ubuntu 24.04 LTS | 18.1.3 | `ubuntu-24.04` |
| `ubuntu-20.04-plugins` | x86_64 | Ubuntu 20.04 LTS | 18 | `ubuntu-20.04` |
| `manylinux_2_28-plugins` | x86_64, aarch64 | AlmaLinux 8.10 | 19.1.5 | `manylinux_2_28` |

The other tags, such as `ubuntu-build-clang`, `ubuntu-build-gcc`, and the ones that end with `-plugins-deps`, are the images of the earlier versions. They are kept but no longer updated. See the [image list](https://github.com/WasmEdge/devcontainer#images) of the repository for all the tags.
