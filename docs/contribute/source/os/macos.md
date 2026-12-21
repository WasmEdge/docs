---
sidebar_position: 2
---

# Build on macOS

WasmEdge builds on Intel (`x86_64`) and Apple silicon (`arm64`). The [CI build matrix](https://github.com/WasmEdge/WasmEdge/blob/{{wasmedge_version}}/.github/workflows/build.yml) tests Apple silicon on macOS 15 only, and the release packages for Intel are no longer provided after `0.18.1`.

## Get Source Code

```bash
git clone https://github.com/WasmEdge/WasmEdge.git
cd WasmEdge
```

## Requirements and Dependencies

The default build requires LLVM and the matching LLD development libraries. WasmEdge supports LLVM 9 through 23. For a dynamically linked build with Homebrew, install matching LLVM and LLD formulae:

```bash
brew install cmake ninja llvm@23 lld@23
export LLVM_DIR="$(brew --prefix llvm@23)/lib/cmake/llvm"
export LLD_DIR="$(brew --prefix lld@23)/lib/cmake/lld"
export CC=clang
export CXX=clang++
```

## Build WasmEdge

Please refer to [here](../build_from_src.md#cmake-building-options) for the descriptions of all CMake options.

```bash
cmake -Bbuild -GNinja -DWASMEDGE_BUILD_TESTS=ON .
cmake --build build
```

For a statically linked LLVM backend, follow the [WasmEdge macOS workflow](https://github.com/WasmEdge/WasmEdge/blob/{{wasmedge_version}}/.github/workflows/reusable-build-on-macos.yml), which installs a matching static LLD from the WasmEdge Homebrew tap and sets `WASMEDGE_LINK_LLVM_STATIC=ON`.

## Run Tests

The following tests are available only when the build option `WASMEDGE_BUILD_TESTS` is set to `ON`.

Users can use these tests to verify the correctness of WasmEdge binaries.

```bash
cd build
DYLD_LIBRARY_PATH=$(pwd)/lib/api ctest
```
