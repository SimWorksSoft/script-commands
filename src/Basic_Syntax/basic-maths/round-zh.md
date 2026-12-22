---
title: round
description: 介绍基础数学中 `round` 命令的用途、语法和示例。
keywords: round,Basic Maths,基础数学
businessId: Script-Commands_round
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# round

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
以双精度浮点数的形式返回最接近浮点输入 X 的整数值。

**语法**
|代码| 功能 |
|:---|:---|
|`out = round(X); `|以双精度浮点数的形式返回最接近浮点输入 X 的整数值。返回值根据当前设置的机器舍入模式进行舍入。如果设置为就近舍入且函数参数与舍入结果之差恰好为 0.5，则结果将舍入到最接近的偶数。|

**示例**
```msf
A = rand(2, 3).*10

B = round(A)

```
结果：
```msf
A =
    2.07460493    9.58588481    5.36877036
    0.66318281    7.68718481    6.99025512
B =
             2            10             5
             1             8             7

```

**另见** 
[`floor`](floor-zh.md), [`ceil`](ceil-zh.md)
