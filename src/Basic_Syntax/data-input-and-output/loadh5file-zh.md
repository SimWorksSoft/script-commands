---
title: loadh5file
description: 介绍数据的导入和导出中 `loadh5file` 命令的用途、语法和示例。
keywords: loadh5file,Data Input and Output,数据的导入和导出
businessId: Script-Commands_loadh5file
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# loadh5file

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

导入指定的 HDF5（.h5）文件。

**语法**

|代码|功能|
|:---|:---|
|`loadh5file( file_path ) `| 导入由文件路径 *file_path* 指定的 HDF5 文件中的数据。输入 *file_path* 必须是字符串或字符串变量。 |
|`loadh5file( file_path, var )`| 将由 *file_path* 指定的 HDF5 文件中的数据存储到结构体 *var* 中。如果 *var* 是结构体变量，数据将附加到 *var*；否则 *var* 将被赋值为一个结构体变量。 |

**示例**

导入 HDF5 文件中的数据。

```msf
file_path = 'D:\H5\example.h5';

loadh5file( file_path );

```

**另见**
[`saveh5file`](saveh5file-zh.md)
