---
title: conj
description: 介绍基础数学中 `conj` 命令的用途、语法和示例。
keywords: conj,Basic Maths,基础数学
businessId: Script-Commands_conj
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# conj

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
复共轭。

**语法**
|代码| 功能 |
|:---|:---|
|`out = conj ( A );`|返回输入参数的复共轭。对于矩阵参数，逐元素执行复共轭运算。|

**示例**
```msf
b = [1+2j, 3+4j; 5, 6-7j]

out = conj(b)
```

结果：
```msf 
b =
              1 +           2i              3 +           4i
              5 +           0i              6 -           7i
out =
              1 -           2i              3 -           4i
              5 +          -0i              6 +           7i
```

**另见**
[`imag`](imag-zh.md)
