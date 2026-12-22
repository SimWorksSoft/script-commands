---
title: saveh5file
description: 介绍数据的导入和导出中 `saveh5file` 命令的用途、语法和示例。
keywords: saveh5file,Data Input and Output,数据的导入和导出
businessId: Script-Commands_saveh5file
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# saveh5file

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

将数据保存到 HDF5（.h5）文件中。

**语法**

|代码|功能|
|:---|:---|
|`saveh5file( file_path, var_1, var_2, ..., var_N )`| 将指定的变量 *var_1*、*var_2*、...、*var_N* 保存到 HDF5 文件中。 |

**示例**

将变量保存到 HDF5 文件中。

```msf
file_path = 'D:\H5\example.h5';

a = 1; 
b = 'str';

# save variables a and b to the HDF5 file named example.h5
saveh5file( file_path, a, b );
```

**另见**
[`loadh5file`](loadh5file-zh.md)
