---
title: writem
description: Writes the matrix data to the file in designated format.
keywords: writem,Data Input and Output,数据的导入和导出
businessId: Script-Commands_writem
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# writem

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Writes the matrix data to the file in designated format.

`writem` is the counterpart to `readm`. `writem` writes the matrix data to the file denoted by the 1st argument in a generic format.

The format used is:
```msf
line 1:     value[1;1]     ...  value[1;ncol] \n
...
line nrow:  value[nrow;1]  ...  value[nrow;ncol] \n
```   

`writem` will write real and complex numeric matrices, as well as string matrices even though `readm` can only read real numeric matrices. Complex matrices are written as a single 2*nrow by ncolumn real matrix. Sparse matrices are written as triplets (row column value) for each element of the matrix.

`writem` does not close the file after writing A. The file is left open for further writes if necessary. `fclose` can be called to explicitly close the file.

**Syntax**
|Code| Function |
|:---|:---|
|`out = writem ( 'filename' , A )`|Writes a matrix in ASCII format.|

**Example**
```msf
a = [1, 2, 3];
writem("stdout.txt", a)
fclose("stdout.txt")
```

**See also**
[`fclose`](fclose.md), [`getline`](../basic-operations/getline.md), [`fopen`](fopen.md), [`readm`](readm.md), [`write`](write.md)
