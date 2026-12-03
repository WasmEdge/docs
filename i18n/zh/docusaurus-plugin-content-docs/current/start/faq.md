---
sidebar_position: 4
---

# Frequently Asked Questions

This FAQ page is designed to address the most common technical questions about WasmEdge. If your question is not directly answered here, please refer to the WasmEdge [documentation](https://wasmedge.org/docs/) or engage with the WasmEdge community via discord.

## 1. How does WasmEdge handle memory sharing between modules?

One module can export its linear memory and another can import that memory with a compatible type. Both modules then read and write the same bytes. Register the exporting module before instantiating the importing module. See [Working with multiple modules](../embed/c/multiple_modules.md).

## 2. Can WasmEdge support model training?

As of now, WasmEdge supports [model inference](https://www.secondstate.io/articles/fast-llm-inference/). It uses the WASI-NN API to make predictions using pre-trained models. However, model training is not yet supported. It only allows for the execution of pre-trained models.

## 3. What is the internal flow of WasmEdge?

WasmEdge loads, validates, and instantiates the module, then invokes a function. The CLI uses the interpreter by default. To run code produced by `wasmedge compile`, select `--run-mode=aot`. See the [CLI options](build-and-run/cli.md).

## 4. Why is my plugin crashing?

If your plugin crashes, it might be due to several reasons. It could be related to incorrect use of the WasmEdge API, or the plugin may be incompatible with the WasmEdge version you're using. It's recommended to debug the plugin using a debugger tool to get more detailed error information. Also it you should check the [plug-in documentation](https://wasmedge.org/docs/contribute/plugin/test_plugin)

## 5. How does a guest run inference with WASI-NN?

Install the WASI-NN plug-in for your model’s backend. The guest loads a graph with `load`, creates a context with `init_execution_context`, supplies tensors with `set_input`, calls `compute`, and reads the results with `get_output`. See the [TensorFlow Lite example](../develop/rust/wasinn/tensorflow_lite.md).

## 6. Which TensorFlow models can I run with WASI-NN?

The [WASI-NN TensorFlow Lite backend](../develop/rust/wasinn/tensorflow_lite.md) runs `.tflite` models. For TensorFlow models, use the [WasmEdge TensorFlow plug-in and its guest API](../develop/rust/wasinn/tf_plugin.md).

## 7. How to read a host file in WasmEdge runtime?

WasmEdge provides the WASI (WebAssembly System Interface) API for interacting with the host system, including file operations. You can use the [WASI API](https://wasmedge.org/docs/embed/go/reference/0.11.x?_highlight=wasi&_highlight=api#preregistrations) to open and read files from the host system.

## 8. What's the relationship between WasmEdge and Second State

The relationship between WasmEdge and Second State is rooted in the latter contributing their WasmEdge Runtime project to the Cloud Native Computing Foundation (CNCF). Subsequently, Second State became one of the maintainers for WasmEdge. As WasmEdge seeks to broaden its community, it continues to search for additional maintainers.

Please remember, this FAQ page is not exhaustive, and the WasmEdge community is always ready to help with any questions or issues you may have. Don't hesitate to reach out if you need assistance in our [Discord server](https://discord.gg/h4KDyB8XTt).
