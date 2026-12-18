---
sidebar_position: 2
---

# Upgrade to WasmEdge 0.19.0

Due to the WasmEdge C API breaking changes, this document shows the guideline for programming with WasmEdge C API to upgrade from the `0.18.2` to the `0.19.0` version.

## Concepts

1. Changed the values of the `WasmEdge_ErrCode` and `WasmEdge_Proposal` enumerations.

   The error codes are regrouped, with some of them renamed or removed, and the new `WasmEdge_Proposal_WideArithmetic` value is added before `WasmEdge_Proposal_Component`. Developers should rebuild the applications with the new headers.

2. Changed the `uint128_t` and `int128_t` types on 64-bit Windows.

   These types are defined as the structs with an alignment of 16 for every compiler, which changed the size of `WasmEdge_Value` for MSVC and the return of `WasmEdge_ValueGetV128()` for Clang. The hosts on Windows should be rebuilt with the new headers.

3. Changed the indices of the SIMD and atomic instructions in the cost table.

   The 4 new wide-arithmetic instructions take the indices 243 to 246 of the cost table array of `WasmEdge_StatisticsSetCostTable()`, which moves the entries of the SIMD and atomic instructions forward by 4. Developers who set the costs at the index 243 or after should shift these entries by 4.

4. Introduced the table size limit.

   The table instances are limited to 10000000 elements by default. The new APIs are:

   - `WasmEdge_ConfigureSetMaxTableSize()`: set the table size limit in the configure context.
   - `WasmEdge_ConfigureGetMaxTableSize()`: get the table size limit from the configure context.

5. Introduced new APIs for creating the table and memory instances with limits.

   - `WasmEdge_TableInstanceCreateWithSizeLimit()`: create a table instance with the size limit.
   - `WasmEdge_TableInstanceCreateWithInitAndSizeLimit()`: create a table instance with the default initial value and the size limit.
   - `WasmEdge_MemoryInstanceCreateWithPageLimit()`: create a memory instance with the page limit.

6. Introduced new APIs for the experimental WAT loader.

   - `WasmEdge_ConfigureSetEnableWAT()`: set the WebAssembly text format input flag in the configure context.
   - `WasmEdge_ConfigureIsEnableWAT()`: get the WebAssembly text format input flag from the configure context.

## Table size limit configuration

After `0.19.0`, developers can limit the element count of the table instances in the configure context.

```c
WasmEdge_ConfigureContext *ConfCxt = WasmEdge_ConfigureCreate();
WasmEdge_ConfigureSetMaxTableSize(ConfCxt, 1024);
uint64_t TableSize = WasmEdge_ConfigureGetMaxTableSize(ConfCxt);
/* The `TableSize` will be 1024. */
WasmEdge_ConfigureDelete(ConfCxt);
```

For the table and memory instances created by the host, developers can assign the limit when creating them. The instances will not grow beyond the limit, no matter what the maximum of their types is.

```c
/* Create a limit context with min=10, max=20, 32-bit address, non-shared. */
WasmEdge_LimitContext *TabLimit = WasmEdge_LimitCreateWithMax(10, 20, false, false);
WasmEdge_TableTypeContext *TabTypeCxt =
    WasmEdge_TableTypeCreate(WasmEdge_ValTypeGenFuncRef(), TabLimit);
WasmEdge_LimitDelete(TabLimit);
/* The table instance will not grow beyond 12 elements. */
WasmEdge_TableInstanceContext *HostTable =
    WasmEdge_TableInstanceCreateWithSizeLimit(TabTypeCxt, 12);
WasmEdge_TableTypeDelete(TabTypeCxt);
WasmEdge_TableInstanceDelete(HostTable);
```

## WAT text format input

After `0.19.0`, developers can turn on the experimental loader of the WebAssembly text format in the configure context.

```c
WasmEdge_ConfigureContext *ConfCxt = WasmEdge_ConfigureCreate();
WasmEdge_ConfigureSetEnableWAT(ConfCxt, true);
WasmEdge_VMContext *VMCxt = WasmEdge_VMCreate(ConfCxt, NULL);
/* The VM context accepts the text input in addition to the binary modules. */
WasmEdge_Result Res = WasmEdge_VMLoadWasmFromFile(VMCxt, "fibonacci.wat");
WasmEdge_VMDelete(VMCxt);
WasmEdge_ConfigureDelete(ConfCxt);
```
