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
**描述**
将数据保存到 .mdf（MaxCloud 数据文件）文件中。

**语法**
|代码| 功能|
|:---|:---|
|`savedatafile('file_path');`|将*脚本工作区*中的所有当前变量保存到指定的 .mdf 文件中。如果 'file_path' 不是绝对路径，则默认当前路径为工作路径。|
|`savedatafile('file_path', var1, var2, ...);`| 将*脚本工作区*中的指定变量保存到指定的 .mdf 文件中。如果 'file_path' 不是绝对路径，则默认当前路径为工作路径。|

**示例**  
```msf
b=[1,2];
jh=[3,4;5,7];
savedatafile('data', b, jh);
```
.mdf 文件 *data.mdf* 将保存在工作路径中。

**另见**
[`savematlabmatfile`](savematlabmatfile-zh.md)
