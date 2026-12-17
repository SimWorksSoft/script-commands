---
title: cumprod
description: 介绍基础数学中 `cumprod` 命令的用途、语法和示例。
keywords: cumprod,Basic Maths,基础数学
businessId: Script-Commands_cumprod
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cumprod

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Computes the running or cumulative product of the input.

**Syntax**
|Code| Function |
|:---|:---|
|`out = cumprod ( A );`|Computes the running or cumulative product of the input *A*. If the input is a rectangular matrix, then the cumulative product operation is performed over each column of the matrix respectively.|

**Example**

```msf
a = 1:4 
b = cumprod (a) 
```
Result:
```msf
a =
             1             2             3             4
b =
             1             2             6            24
```
**See also**
[`cumsum`](cumsum-zh.md)
