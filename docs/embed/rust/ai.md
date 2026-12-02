---
sidebar_position: 5
---

# Run a WASI-NN guest

Run a bird classifier from a Rust host. The guest reads an image and a model, then calls WASI-NN to classify the bird. The host uses WASI Preview 1 for file access and the WASI-NN plug-in for inference.

## Prepare the host and model

Start with a [Rust SDK project](intro.md). On Linux with glibc (x86-64 or Arm64) or on an Apple silicon Mac, run the [WasmEdge installer](../../start/install.md#install-wasmedge-with-plug-ins) with `--version 0.17.1 --plugins wasi_nn-tensorflowlite`. It installs the shared runtime, plug-in, and backend libraries. Source the installed `env` file.

On an Intel Mac, install WasmEdge 0.17.1 and extract the TensorFlow Lite plug-in for `darwin_24-x86_64` from the [0.17.1 release](https://github.com/WasmEdge/WasmEdge/releases/tag/0.17.1) into the plug-in directory. Install the [TensorFlow Lite dependencies](../../start/install.md#tensorflow-lite-dependencies) for `TF-2.12.0-CC` and `darwin_x86_64`.

Link the host project to that installation. Under `[dependencies]` in the host's `Cargo.toml`, use `wasmedge-sdk = "=0.17.1"`.

## Build the classifier

Build the [bird classifier](https://github.com/second-state/WasmEdge-WASINN-examples/tree/f66cd2bbcef56bb7199432b724febcaddc2b9e93/tflite-birds_v1-image) from source so it uses WASI-NN bindings that match this plug-in. Run these commands in the host project directory.

```bash
sample=https://raw.githubusercontent.com/second-state/WasmEdge-WASINN-examples/f66cd2bbcef56bb7199432b724febcaddc2b9e93/tflite-birds_v1-image
mkdir -p bird-guest/src assets
for file in Cargo.toml src/main.rs src/imagenet_classes.rs; do
  curl -fL "$sample/rust/$file" -o "bird-guest/$file"
done
curl -fL "$sample/lite-model_aiy_vision_classifier_birds_V1_3.tflite" -o assets/birds.tflite
curl -fL "$sample/bird.jpg" -o assets/bird.jpg

rustup target add wasm32-wasip1
cargo build --release --manifest-path bird-guest/Cargo.toml --target wasm32-wasip1 --target-dir bird-target
cp bird-target/wasm32-wasip1/release/wasmedge-wasinn-example-tflite-bird-image.wasm bird.wasm
```

## Register both imports

Replace `src/main.rs` with this program. It gives the guest access to the `assets` directory as its current directory and passes both file names in the WASI arguments.

```rust
use std::collections::HashMap;
use wasmedge_sdk::{plugin::PluginManager, wasi::WasiModule, Module, Store, Vm};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    PluginManager::load(None)?;
    let mut nn = PluginManager::load_plugin_wasi_nn()?;
    let mut wasi = WasiModule::create(
        Some(vec!["bird.wasm", "birds.tflite", "bird.jpg"]),
        None,
        Some(vec![".:assets"]),
    )?;
    let imports = HashMap::from([
        (wasi.name().to_owned(), wasi.as_mut()),
        ("wasi_ephemeral_nn".to_owned(), &mut nn),
    ]);
    let mut vm = Vm::new(Store::new(None, imports)?);
    vm.register_module(None, Module::from_file(None, "bird.wasm")?)?;
    vm.run_func(None, "_start", [])?;
    drop(vm);

    let status = wasi.exit_code();
    if status != 0 {
        return Err(format!("classifier exited with code {status}").into());
    }
    Ok(())
}
```

Run `cargo run`. The guest prints five matches. For the supplied image, the first match is `Aix galericulata` (Mandarin duck).

If plug-in lookup fails, set `WASMEDGE_PLUGIN_PATH` to the directory that contains the native plug-in. If the classifier cannot open a file, check the two names in `assets` against the WASI arguments.

The guest in this example reads the model itself. For guests that load a model by name, enable the SDK's `wasi_nn` feature and call `PluginManager::nn_preload` before creating the plug-in instance. To use PyTorch, choose a guest, model, and native plug-in built for that backend. See the [PyTorch guest example](../../develop/rust/wasinn/pytorch.md).
