---
title: int
description: 介绍基础数学中 `int` 命令的用途、语法和示例。
keywords: int,Basic Maths,基础数学
businessId: Script-Commands_int
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# int

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Converts the input to integer.

**Syntax**
|Code| Function |
|:---|:---|
|`out = int(X);`|Converts the input to integer. If the argument is a matrix then the int operation is performed on an element-by-element basis.|

**Example**
```msf
b = 3.14159;
b_int = int(b)
```
Result :
```msf
b_int =
             3

```
**See also**
[`ceil`](ceil-zh.md), [`floor`](floor-zh.md)
