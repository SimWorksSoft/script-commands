---
title: sign
description: 介绍基础数学中 `sign` 命令的用途、语法和示例。
keywords: sign,Basic Maths,基础数学
businessId: Script-Commands_sign
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# sign

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回 A 的符号。对于复数标量，`sign` 返回：`A ./ abs (A)`。
`sign` 函数对实数和复数矩阵按元素执行运算。

**语法**
|代码| 功能 |
|:---|:---|
|`out = sign ( A );`|返回 A 的符号。|

**示例**
```msf
z = 3 + 4j;

out = sign(z)
```

结果：
```msf
out =
            0.6 +         0.8i

```
