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
**描述**
格式化打印输出到字符串。

此 `sprintf` 函数是 C 语言 `sprintf()` 的受限实现，不支持所有 C 语言数据类型。

**语法**
|代码| 功能 |
|:---|:---|
|`out = sprintf( stringvar, formatstr, VARi ... )`|格式化打印输出到字符串。|

输入参数的含义如下：
- stringvar
`sprintf` 的输出结果将写入该变量。
- formatstr
有效的 `sprintf` 格式字符串。
- VARi
任意数量与格式字符串匹配的常量或变量。`sprintf` 无法将向量、矩阵或结构体对象作为一个整体打印输出。有效的打印对象为字符串、常量和标量。

**另见**
[`printf`](printf-zh.md), [`fprintf`](fprintf-zh.md), [`write`](write-zh.md), [`fread`](fread-zh.md)
