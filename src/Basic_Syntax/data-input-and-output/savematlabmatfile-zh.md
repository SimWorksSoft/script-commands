---
title: savematlabmatfile
description: 介绍数据的导入和导出中 `savematlabmatfile` 命令的用途、语法和示例。
keywords: savematlabmatfile,Data Input and Output,数据的导入和导出
businessId: Script-Commands_savematlabmatfile
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# savematlabmatfile

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Saves data to .mat (MATLAB-FILE) file.

**Syntax**
|Code| Function |
|:---|:---|
|`savematlabmatfile('file_path');`|Saves all current variables to the specified .mat file. If the 'file_path' is not an absolute path, the current path is the work path.|
|`savematlabmatfile('file_path', var1, var2...)`| Saves the specified variables to the .mat file. If the 'file_path' is not an absolute path, the current path is the work path.|

**Example**
```msf
b=[1,2];
jh=[3,4;5,7];
savematlabmatfile('data',b,jh);
```

The .mat file *data.mat* will be saved in the work path.

**See also**
[`loadmatlabmatfile`](loadmatlabmatfile-zh.md)
