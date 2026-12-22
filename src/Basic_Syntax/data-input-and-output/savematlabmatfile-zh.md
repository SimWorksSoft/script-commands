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
**描述**
将数据保存到 .mat（MATLAB 文件）文件中。

**语法**
|代码| 功能 |
|:---|:---|
|`savematlabmatfile('file_path');`|将当前所有变量保存到指定的 .mat 文件中。如果 'file_path' 不是绝对路径，则默认当前路径为工作路径。|
|`savematlabmatfile('file_path', var1, var2...)`| 将指定的变量保存到 .mat 文件中。如果 'file_path' 不是绝对路径，则默认当前路径为工作路径。|

**示例**
```msf
b=[1,2];
jh=[3,4;5,7];
savematlabmatfile('data',b,jh);
```

.mat 文件 *data.mat* 将保存在工作路径中。

**另见**
[`loadmatlabmatfile`](loadmatlabmatfile-zh.md)
