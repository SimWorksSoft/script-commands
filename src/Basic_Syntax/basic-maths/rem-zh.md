---
title: rem
description: 介绍基础数学中 `rem` 命令的用途、语法和示例。
keywords: rem,Basic Maths,基础数学
businessId: Script-Commands_rem
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# rem

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算 A / B 的余数。

*注意：*
`mod( A, B )` 与 `rem( A, B)` 等价。`mod` 是内置函数，在对矩阵进行运算时速度要快得多。`rem` 主要是为了兼容 MATLAB 而提供的。

**语法**
|代码| 功能 |
|:---|:---|
|`out = rem(A, B);`|计算 A / B 的余数。|

**示例**
```msf
x = 10;
y = 3;

z = rem(x, y)

```
结果：
```msf
z =
             1
```

**另见** 
[`mod`](mod-zh.md)
