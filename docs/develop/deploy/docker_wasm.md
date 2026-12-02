---
sidebar_position: 2
---

# Docker + Wasm

## Run WasmEdge inside a Linux container

With an engine that runs Linux containers, package your module and the WasmEdge runtime in the same image. Docker starts a Linux container and the image's command runs your module with `wasmedge`. [Build a sample image, run it, and check its output](using-wasmedge-in-docker.md#run-a-simple-webassembly-app).

## Run a Wasm image with Docker Desktop

Docker has deprecated its built-in Wasm workloads feature. If you maintain an installation that still provides it, enable the containerd image store and the Wasm option before selecting the WasmEdge shim. [Docker Desktop feature status and settings](https://docs.docker.com/desktop/features/wasm/).

With that runtime enabled, [run the prebuilt hello-world image](../../start/getting-started/quick_start_docker.md#run-a-standalone-wasm-app) and look for `Hello WasmEdge!`. To package your own module for this integration, follow the [Docker build and Compose guide](../../start/build-and-run/docker_wasm.md).
