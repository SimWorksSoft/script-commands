---
title: loadmatlabmatfile
description: 介绍数据的导入和导出中 `loadmatlabmatfile` 命令的用途、语法和示例。
keywords: loadmatlabmatfile,Data Input and Output,数据的导入和导出
businessId: Script-Commands_loadmatlabmatfile
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# loadmatlabmatfile

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将指定的 .mat 文件中的数据加载到工作区。

**语法**
|代码| 功能 |
|:---|:---|
|`loadmatlabmatfile('file_path');`|将指定 .mat 文件中的所有数据加载到工作区。 |
|`loadmatlabmatfile('file_path', var);`|将指定 .mat 文件中的数据加载到变量 *var* 中。如果 *var* 是结构体变量，数据将附加到 *var*；否则 *var* 将被赋值为一个结构体变量。|

**示例**  
```msf
# The data in data.mat will be loaded into workspace.
loadmatlabmatfile('data.mat');
 
# The data in data.mat will be packaged into a struct variable and assigned to var.
var = struct();
loadmatlabmatfile('data.mat', var);
 
```
