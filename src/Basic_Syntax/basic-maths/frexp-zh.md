---
title: frexp
description: 介绍基础数学中 `frexp` 命令的用途、语法和示例。
keywords: frexp,Basic Maths,基础数学
businessId: Script-Commands_frexp
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# frexp

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将浮点数分解为小数部分（尾数）和整数部分（指数）。

`frexp` 返回一个包含 f（0.5 <= abs(f) <= 1）和指数 e 的结构体，输入 A 可表示为：
$$A = f * 2^{e}$$

如果 A 为零，则 e 和 f 均为零。

`frexp` 可作用于任意维度的实数矩阵。

**语法**
|代码| 功能|
|:---|:---|
|`out = frexp( A );`|返回一个包含字段 f 和 e 的结构体。`frexp` 将 A 分解为一个归一化小数（返回在 f 中，其绝对值位于区间 [0.5, 1.0] 内）和一个 2 的幂次（返回在 e 中）。|

**示例**
```msf
out = frexp(5)

out.f*2.^out.e

```

结果：
```msf
out =
  struct with fields:
    e: 3
    f: 0.625
val =
             5
```

**另见**
[`ldexp`](ldexp-zh.md)
