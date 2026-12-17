---
title: fwrite
description: Binary stream output.
keywords: fwrite,Data Input and Output,数据的导入和导出
businessId: Script-Commands_fwrite
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# fwrite

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Binary stream output. 

**Syntax**
|Code| Function |
|:---|:---|
|`out = fwrite ( 'file_name', type, data )`| `fwrite` writes *data* to the file identified by *'file_name'*. The *data* is cast, or converted to the data type identified in *type*. `fwrite` roughly mimics the C programming language's `fwrite` library function. The *data* can either be a dense numeric matrix, or a string matrix. The size of the matrix does not need to be specified because the entire matrix is written. If *data* is a string matrix, then the first character of each element is written to the file named *file_name*, after being coerced to type *type*. Allowable type arguments are num and string. |

**See also**
[`fread`](fread.md), [`fseek`](../basic-operations/fseek.md), [`fclose`](fclose.md), [`fopen`](fopen.md), [`write`](write.md)
