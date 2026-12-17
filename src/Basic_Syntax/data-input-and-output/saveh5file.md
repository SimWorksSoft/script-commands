---
title: saveh5file
description: Saves data to HDF5 ( .h5) file.
keywords: saveh5file,Data Input and Output,数据的导入和导出
businessId: Script-Commands_saveh5file
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# saveh5file

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**

Saves data to HDF5 ( .h5) file.

**Syntax**

|Code|Function|
|:---|:---|
|`saveh5file( file_path, var_1, var_2, ..., var_N )`| Saves the specified variables *var_1* , *var_2* , ... , *var_N* to the HDF5 file. |

**Example**

Saves variables to an HDF5 file.

```msf
file_path = 'D:\H5\example.h5';

a = 1; 
b = 'str';

# save variables a and b to the HDF5 file named example.h5
saveh5file( file_path, a, b );
```

**See also**
[`loadh5file`](loadh5file.md)
