---
title: findnearest
description: 介绍基本操作中 `findnearest` 命令的用途、语法和示例。
keywords: findnearest,Basic Operations,基本操作
businessId: Script-Commands_findnearest
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# findnearest

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
查找最接近输入数据的元素。
`findnearest` 返回一个向量，其中包含最接近输入数据的元素索引，以及该数据与各元素之间的差值 *Delta_data*。

**语法**
|代码|功能|
|:---|:---|
|`[Ind, Delta_data] = findnearest(data, point);`|返回一个向量 *Ind*（包含输入数据 *data* 中最接近目标值的元素索引），以及目标值与各元素之间的差值 *Delta_data*。|

**示例**
```msf
a = [-1, 4, 1.5, 0.2, -0.2]
[ind, delta] = findnearest(a,0.5)

```
结果：
```msf
a =
            -1             4           1.5           0.2          -0.2
ind =
             4

delta =
          -1.5           3.5             1          -0.3          -0.7

```
