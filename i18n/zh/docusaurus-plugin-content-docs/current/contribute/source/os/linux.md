---
sidebar_position: 1
---

# Build on Linux

## Get the Source Code

```bash
git clone https://github.com/WasmEdge/WasmEdge.git
cd WasmEdge
```

## Prepare the Environment

### Docker Images

The easiest way to set up the environment is using the WasmEdge docker images.

You can use the following commands to get our latest docker image [from dockerhub](https://hub.docker.com/search?q=wasmedge):

```bash
docker pull wasmedge/wasmedge # Pulls the latest - wasmedge/wasmedge:latest
```

构建 manylinux 版本时，请根据目标架构拉取 `wasmedge/wasmedge:manylinux_2_28_x86_64` 或 `wasmedge/wasmedge:manylinux_2_28_aarch64`。其他标签见[构建镜像列表](../docker.md)。

WasmEdge 0.18.1 使用这些镜像构建适用于 glibc 2.28 及以上版本的 manylinux 二进制文件。详见[发布构建矩阵](https://github.com/WasmEdge/WasmEdge/blob/0.18.1/.github/workflows/release.yml)。

### Install Dependencies on Ubuntu Manually

For the developers who don't want to use docker, they can set up the environment on Ubuntu Manually.

Please check that these dependencies are satisfied.

- CMake 3.18 or later.
- LLVM and matching LLD development packages for AOT and JIT compilation. WasmEdge 0.18.1 supports LLVM 9 through 23.
- _(Optional)_ GCC 11.1.0 (>= 9.4.0), install it if you prefer to use GCC toolchain.

After `WasmEdge 0.13.0`, the `boost` dependency is not needed.

#### For Ubuntu 22.04

```bash
# Tools and libraries
sudo apt install -y \
   software-properties-common \
   cmake

# And you will need to install llvm for the AOT runtime
sudo apt install -y \
   llvm-14-dev \
   liblld-14-dev

# WasmEdge supports both clang++ and g++ compilers.
# You can choose one of them to build this project.
# If you prefer GCC, then:
sudo apt install -y gcc g++
# Or if you prefer clang, then:
sudo apt install -y clang-14
```

#### For Ubuntu 20.04

The Ubuntu 20.04 repositories provide CMake 3.16. Install CMake 3.18 or later from the [CMake downloads](https://cmake.org/download/) and check the version on your path:

```bash
cmake --version

# And you will need to install llvm for the AOT runtime
sudo apt install -y \
   llvm-12-dev \
   liblld-12-dev

# WasmEdge supports both clang++ and g++ compilers.
# You can choose one of them to build this project.
# If you prefer GCC, then:
sudo apt install -y gcc g++
# Or if you prefer clang, then:
sudo apt install -y clang-12
```

## Build WasmEdge

Please refer to [here](../build_from_src.md#cmake-building-options) for the descriptions of all CMake options.

```bash
# After pulling our wasmedge docker image
docker run -it --rm \
    -v <path/to/your/wasmedge/source/folder>:/root/wasmedge \
    wasmedge/wasmedge:latest
# In docker
cd /root/wasmedge
# If you don't use docker then you need to run only the following commands in the cloned repository root
mkdir -p build && cd build
cmake -DCMAKE_BUILD_TYPE=Release -DWASMEDGE_BUILD_TESTS=ON .. && make -j
```

## Run Tests

The following tests are available only when the build option `WASMEDGE_BUILD_TESTS` is set to `ON`.

Users can use these tests to verify the correctness of WasmEdge binaries.

```bash
# In docker
cd <path/to/wasmedge/build_folder>
LD_LIBRARY_PATH=$(pwd)/lib/api ctest
```
