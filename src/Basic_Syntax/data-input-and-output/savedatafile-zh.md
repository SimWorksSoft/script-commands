---
title: savedatafile
description: 介绍数据的导入和导出中 `savedatafile` 命令的用途、语法和示例。
keywords: savedatafile,Data Input and Output,数据的导入和导出
businessId: Script-Commands_savedatafile
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# savedatafile

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Saves data to .mdf (MaxCloud Data File) file.

**Syntax**
|Code| Function|
|:---|:---|
|`savedatafile('file_path');`|Saves all the current variables in the *Script Workspace* to the specified .mdf file. If the 'file_path' is not an absolute path, the current path is the work path.|
|`savedatafile('file_path', var1, var2, ...);`| Saves the specified variables in the *Script Workspace* to the designated .mdf file. If 'file_path' is not an absolute path, the current path is the work path.|

**Example**  
```msf
b=[1,2];
jh=[3,4;5,7];
savedatafile('data', b, jh);
```
The .mdf file *data.mdf* will be saved in the work path.

**See also**
[`savematlabmatfile`](savematlabmatfile-zh.md)
