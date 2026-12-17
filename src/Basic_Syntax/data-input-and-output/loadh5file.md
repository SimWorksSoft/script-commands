---
title: loadh5file
description: Imports the specific HDF5 ( .h5) file.
keywords: loadh5file,Data Input and Output,数据的导入和导出
businessId: Script-Commands_loadh5file
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# loadh5file

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**

Imports the specific HDF5 ( .h5) file.

**Syntax**

|Code|Function|
|:---|:---|
|`loadh5file( file_path ) `| Imports the data in the HDF5 file specified by file path *file_path* . The input *file_path* must be a string or a string variable. |
|`loadh5file( file_path, var )`| Stores the data in HDF5 file specified by *file_path* to the struct *var* . If *var* is a struct variable, it will be attached to *var*, otherwise *var* will be assigned as a struct variable. |

**Example**

Import data in HDF5 file.

```msf
file_path = 'D:\H5\example.h5';

loadh5file( file_path );

```

**See also**
[`saveh5file`](saveh5file.md)
