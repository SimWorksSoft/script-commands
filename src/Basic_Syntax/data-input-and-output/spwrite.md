---
title: spwrite
description: Writes sparse matrix to the designated file.
keywords: spwrite,Data Input and Output,数据的导入和导出
businessId: Script-Commands_spwrite
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# spwrite

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Writes sparse matrix to the designated file.

The `spwrite` function takes at least two arguments. The 1st argument is the string that identifies the file to write to. The file is opened with write permission, destroying any pre-existing contents. The file closed after the matrix is written.

The default format for the sparse matrix is the internal storage format: compressed row-wise storage.

A third, and optional argument, is a string specifying either the default, or an optional output format. The value of the string can be either 'sparse' (default) or 'graph'. The graph output is a file suitable for use with the Metis or Chaco graph partitioning/re-ordering software.

**Syntax**
|Code| Function |
|:---|:---|
|`out = spwrite( FILENAME, SPM, FORMAT )`|Writes the sparse matrix *SPM* to the file named *FILENAME* according to the designated format *FORMAT*.|

**See also**
[`write`](write.md)
