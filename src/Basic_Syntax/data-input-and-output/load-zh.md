---
title: load
description: 介绍数据的导入和导出中 `load` 命令的用途、语法和示例。
keywords: load,Data Input and Output,数据的导入和导出
businessId: Script-Commands_load
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# load

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**  
根据文件路径加载脚本文件。

在脚本命令窗口中，直接输入脚本名称（不带 `load` 命令）将从当前文件夹加载并运行该脚本。这等同于执行 `load("filename");` 后再运行。

**语法**  

| 代码 | 功能 |
|:---|:---|
| `load('file_path');` | 从指定的 *`file_path`* 加载脚本文件。 |

**示例**

```msf
load('D:\scripts\setup.msf');           # Load a script file
# or
setup                   # Load and run a script named "setup"
```

**另见**
[`loadproject`](loadproject-zh.md)
