---
sidebar_position: 1
---

# Install Notes

## Install the Go SDK example dependencies {#install-wasmedge-go-sdk-as-an-example}

This example runs a precompiled Rust WebAssembly module in a Go host using the WasmEdge Go SDK and wasmedge-bindgen. Its [go.mod](https://github.com/second-state/WasmEdge-go-examples/blob/master/go_BindgenFuncs/go.mod) requires Go 1.22 or later and pins WasmEdge-go to v0.14.0. Install the matching WasmEdge runtime before building the example.

```bash
curl -sSf https://raw.githubusercontent.com/WasmEdge/WasmEdge/master/utils/install.sh | bash -s -- -v 0.14.0
source "$HOME/.wasmedge/env"
```

## Run the demo

Clone the [Go SDK example](https://github.com/second-state/WasmEdge-go-examples/tree/master/go_BindgenFuncs) and build the host in its module directory. Go downloads the pinned dependencies during the build.

```bash
git clone https://github.com/second-state/WasmEdge-go-examples.git
cd WasmEdge-go-examples/go_BindgenFuncs
go build
./bindgen_funcs rust_bindgen_funcs_lib.wasm
```

The standard output of this example will be the following:

```bash
Run bindgen -- create_line: {"points":[{"x":1.5,"y":3.8},{"x":2.5,"y":5.8}],"valid":true,"length":2.2360682,"desc":"A thin red line"}
Run bindgen -- say: hello bindgen funcs test
Run bindgen -- obfusticate: N dhvpx oebja sbk whzcf bire gur ynml qbt
Run bindgen -- lowest_common_multiple: 246
Run bindgen -- sha3_digest: [87 27 231 209 189 105 251 49 159 10 211 250 15 159 154 181 43 218 26 141 56 199 25 45 60 10 20 163 54 211 195 203]
Run bindgen -- keccak_digest: [126 194 241 200 151 116 227 33 216 99 159 22 107 3 177 169 216 191 114 156 174 193 32 159 246 228 245 133 52 75 55 27]
```

## Achieve higher performance

Use the following command line if you want to get better performance.

```bash
# Use the AoT mode
wasmedge compile rust_bindgen_funcs_lib.wasm rust_bindgen_funcs_aot.wasm

# Run the demo
./bindgen_funcs rust_bindgen_funcs_aot.wasm
```

That's it. Let's dive into [more examples with WasmEdge Go SDK](/category/go-sdk-for-embedding-wasmedge).
