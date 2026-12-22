---
title: nan
description: 介绍基础数学中 `nan` 命令的用途、语法和示例。
keywords: nan,Basic Maths,基础数学
businessId: Script-Commands_nan
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# nan

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
根据 IEEE-754 标准返回一个 `NaN`（非数字，Not a Number）。判断变量是否包含 `NaN` 的一种方法是将其与自身比较。`NaN == NaN` 始终应返回 FALSE（0）。

**语法**
|代码| 功能 |
|:---|:---|
|`out = nan;`|返回一个 `NaN`（非数字）。|

**示例**
```msf
out = nan;
out_2 = nan;

out == out_2
```
结果：
```msf
val =
             0
```
**另见**
[`inf`](inf-zh.md)
