---
title: mod
description: 介绍基础数学中 `mod` 命令的用途、语法和示例。
keywords: mod,Basic Maths,基础数学
businessId: Script-Commands_mod
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# mod

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回 A 除以 B 的浮点余数。

如果 B 为零或 A/B 发生溢出，`mod(A, B)` 返回 A；否则返回与 B 同号的数 F，满足对某个整数 k 有 A = k * B + F，且 |F| < |B|。

当 `mod` 的参数是两个矩阵时，将按元素执行取模运算。`mod` 也适用于复数。

`mod(x,y)` 等价于：

$$mod(x,y) = x - y * floor(x/y)$$

`mod` 函数遵循 `mod(x,0)` 返回 x 的约定。

**语法**
|代码| 功能 |
|:---|:---|
|`out = mod(A, B);`|返回 A 除以 B 的浮点余数。|

**示例**
```msf
x = 10;
y = 3;

z = mod(x, y)

```
结果：
```msf
z =
             1
```

**另见**
[`rem`](rem-zh.md)
