---
title: fix
description: 介绍基础数学中 `fix` 命令的用途、语法和示例。
keywords: fix,Basic Maths,基础数学
businessId: Script-Commands_fix
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# fix

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
将矩阵 X 的每个元素向零方向取整为最接近的整数。

**语法**
|代码| 功能 |
|:---|:---|
|`out = fix(X);`|将矩阵 X 的每个元素向零方向取整为最接近的整数。|

**示例**
```msf
X = [-1.5, 2.3; 1.5 ,0]

out = fix(X)
```

结果：
```msf
X =
          -1.5           2.3
           1.5             0
out =
            -1             2
             1             0

```

**另见**
[`ceil`](ceil-zh.md), [`floor`](floor-zh.md), [`round`](round-zh.md), [`sign`](sign-zh.md), [`abs`](abs-zh.md)
