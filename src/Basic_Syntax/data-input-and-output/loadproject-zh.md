---
title: loadproject
description: 介绍数据的导入和导出中 `loadproject` 命令的用途、语法和示例。
keywords: loadproject,Data Input and Output,数据的导入和导出
businessId: Script-Commands_loadproject
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# loadproject

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
根据文件路径加载工程文件。

**语法**
|代码 | 功能 |
|:---|:---|
|`loadproject('file_path');`|根据 *'file_path'* 加载工程文件。|

**示例**
```msf
loadproject('F:\projects\new_project.mpps');
```

**另见**
[`saveproject`](saveproject-zh.md)
