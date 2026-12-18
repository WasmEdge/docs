---
sidebar_position: 7
---

# Installer Guide

## Overview

The installer provides the WasmEdge CLI, shared library and headers. Use `--plugins` to add supported plug-ins such as WASI-Crypto and WASI-NN.

## Dependencies

In the first version of the installer, WasmEdge provides a pure shell script implementation. However, it's not easy to maintain and unsuitable when we want to include the extensions and plugins matrix.

To reduce the maintenance cost and improve the development performance, we decided to move forward to a brand new installer written in python and compatible with both Python 2 and 3.

To be compatible with the old one, we use the same entry point, `install.sh`.

## Usage

```bash
curl -sSf https://raw.githubusercontent.com/WasmEdge/WasmEdge/master/utils/install.sh | bash -s -- ${OPTIONS}
```

## Roles

### `install.sh`

The installer entry point.

#### Process

1. Check if the `git` is installed; otherwise, exit with an error `Please install git`.
2. If `PYTHON_EXECUTABLE` is given, try to use `$PYTHON_EXECUTABLE` to execute the `install.py`. Otherwise, go to step 3.
3. If `PYTHON_EXECUTABLE` is not set, `which` command is needed to determine the python-X executable. If it is not found installer exits else, it moves on to the next step.
4. Check if the `python3` is installed. If so, go to step 6. Otherwise, go to step 5.
5. Check if the `python2` is installed. If so, go to step 6. Otherwise, go to step 6.
6. Check if the `python` is installed. If so, go to step 7. Otherwise, exit with an error `Please install python or provide python path via $PYTHON_EXECUTABLE`.
7. Print the detected python version `Using Python: $PYTHON_EXECUTABLE`.
8. Download `install.py` with `curl` or `wget`. If the URL of `install.py` is unreachable due to a network issue, exit with an error `$INSTALL_PY_URL not reachable`. If the `curl` and `wget` are unavailable, exit with an error `curl or wget could not be found`.
9. Execute the `install.py` with all received arguments.

### `install.py`

The actual installer handles all stuff. It supports python2.7 (not tested on earlier versions) and the latest python versions python3.x.

## Options

### Help Msg

- Short Option: `-h`
- Full Option: `--help`
- Description: Show this help message and exit.

### Verbose

- Short Option: `-D`
- Full Option: `--debug`
- Description: Enable verbosity debug

### Specify the version of WasmEdge to install

- Short Option: `-v VERSION`
- Full Option: `--version VERSION`
- Description: Install the given VERSION of WasmEdge
- Available Value: VERSION `{{ wasmedge_version }}` or other valid release versions.
- Note - If supplied an invalid or nonexistent version, the installer exits with an error.
- Note - The installer only supports installing WasmEdge `0.13.0` and the later versions.

### Installation path

- Short Option: `-p PATH`
- Full Option: `--path PATH`
- Description: Install WasmEdge into the given PATH. The default Path is `$HOME/.wasmedge`.
- Note - Any paths other than the ones starting with `/usr` are treated as non-system paths in the internals of the installer. The consequences are different directory structures for both.
- Note - If the path not exists, the folder will be created.

### Skip modifying the shell profiles

- Full Option: `--no-modify-shell-profile`
- Description: Do not modify the shell profile or startup files. Users should source the generated `$INSTALLATION_PATH/env` file manually.

### Uninstallation

#### Run uninstaller before installing

- Short Option: `-r {yes,no}`
- Full Option: `--remove-old {yes, no}`
- Description: Run the uninstaller script before installing. Default `yes`.

#### Use a specific version of the uninstaller

- Short Option: `-u UNINSTALL_SCRIPT_TAG`
- Full Option: `--uninstall-script-tag UNINSTALL_SCRIPT_TAG`
- Description: Use the given GitHub tag to uninstall the script

### Plugins

- Note - Currently, `--plugins` is an experimental option.

- Full Option: `--plugins wasi_crypto:0.13.0`

- Note - The format for this argument is `<plugin_name>:<version_number>`. `<version_number>` is not compulsory. For example, `--plugins wasi_crypto` is a valid option.
- Plug-in names are case-sensitive. Run the installer with `--help` to see the accepted names.
- Note - It's the same as the WasmEdge version if not specified.

### DIST

Use `--dist ubuntu20.04` or `--dist manylinux_2_28` to select a Linux archive for WasmEdge 0.19.0. The installer also accepts `manylinux2014` for older releases that publish those archives. Without an override it detects Ubuntu or chooses the manylinux package for the requested release.

### Platform and OS

- Full Option: `--platform PLATFORM` or `--os OS`
- Description: Install the given `PLATFORM` or `OS` version of WasmEdge. This value should be case insensitive to make the maximum compatibility.
- Available Value (case insensitive): "Linux", "Darwin".

### Machine and Arch

- Full Option: `--machine MACHINE` or `--arch ARCH`
- Description: Install the `MACHINE` or `ARCH` version of WasmEdge.
- Use `x86_64` for Intel/AMD or `arm64` for Apple silicon. On Linux, use `aarch64` for 64-bit Arm.
- Note - WasmEdge does not release the macOS `x86_64` packages after `0.18.1`. The installer exits with an error for the later versions, before the existing installation is removed.

## Behavior

- If an installation exists at `$HOME/.wasmedge`, to be noted as the default installation path, it is removed with or without the uninstaller's invocation.
- WasmEdge installation appends all the files it installs to a file which is located in the installer directory named `env` with its path as `$INSTALLATION_PATH/env`.

### Shell and it's configuration

- Source string in shell configuration is given as `. $INSTALLATION_PATH/env` so that it exports the necessary environment variables for WasmEdge.
- Shell configuration file is appended with source string if it cannot find the source string in that file.
- Currently, it detects only `Bash` and `zsh` shells.
- If the above shells are found, then their respective configuration files `$HOME/.bashrc` and `$HOME/.zshrc` are updated along with `$HOME/.zprofile` and `$HOME/.bash_profile` in the case of Linux.
- In the case of `Darwin`, only `$HOME/.zprofile` is updated with the source string.
