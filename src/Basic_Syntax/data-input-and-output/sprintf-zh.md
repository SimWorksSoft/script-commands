---
title: sprintf
description: 介绍数据的导入和导出中 `sprintf` 命令的用途、语法和示例。
keywords: sprintf,Data Input and Output,数据的导入和导出
businessId: Script-Commands_sprintf
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# sprintf

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Formatted printing to a string.

This `sprintf` function is a limited implementation of the C-language `sprintf()`, and does not support all C-language data types.

**Syntax**
|Code| Function |
|:---|:---|
|`out = sprintf( stringvar, formatstr, VARi ... )`|Formatted printing to a string.|

The meanings of the input parameters are as follows: 
- stringvar
The output of `sprintf` is written to this variable.
- formatstr
A valid `sprintf` format string.
- VARi
Are any number of constants or variables that match the format string. `sprintf` cannot print out vector, matrix, or struct objects as a whole. Valid print objects are strings, constants, and scalars.

**See also**
[`printf`](printf-zh.md), [`fprintf`](fprintf-zh.md), [`write`](write-zh.md), [`fread`](fread-zh.md)
