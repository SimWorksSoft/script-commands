---
title: indexbyxy
description: 介绍基础数学中 `indexbyxy` 命令的用途、语法和示例。
keywords: indexbyxy,Basic Maths,基础数学
businessId: Script-Commands_indexbyxy
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# indexbyxy

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
根据输入向量 *x, y* 返回指定元素。

`indexbyxy` 函数会调用 `sort` 函数对 *x, y* 进行排序，并获取 `sort` 函数返回的索引信息（*y.ind, x.ind*），然后返回由 *y.ind, x.ind* 索引的元素，即 *fyx(y.ind, x.ind)*。

**语法**
|代码|功能|
|:---|:---|
|`out = indexbyxy(y, x, fyx);`|根据输入向量 *y, x* 返回指定元素。|

**示例**

```msf
fyx = rand(3,3)
y = [1, 3, 2];
x = [1, 2];

out = indexbyxy(y, x, fyx)


```

结果：
```msf
fyx =
   0.225171864   0.400170177   0.252445549
   0.861157596   0.995036304   0.926949918
    0.63800782   0.225752905     0.1726145
out =
   0.225171864   0.252445549   0.400170177
   0.861157596   0.926949918   0.995036304
```
