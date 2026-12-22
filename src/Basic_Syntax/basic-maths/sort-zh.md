---
title: sort
description: 介绍基础数学中 `sort` 命令的用途、语法和示例。
keywords: sort,Basic Maths,基础数学
businessId: Script-Commands_sort
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# sort

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
对数组元素进行排序。

**语法**
|代码| 功能|
|:---|:---|
|`[val,ind] = sort(A)`|如果 *A* 是向量（行向量或列向量），则 *val* 和 *ind* 分别为排序后的值和索引。如果 *A* 是矩阵（m > 2），将分别对 *A* 的每一列执行排序操作，此时 *val* 为排序后的列，*ind* 为排序后的索引。数值矩阵按数值升序排列；复数矩阵按绝对值排序；字符串矩阵按字母顺序排序（使用 `strcmp()`）。|

**示例**
```msf
  m=[2,54,78,1,34,78,99,55];
  [val,ind] = sort(m);
```
结果：
```msf
 val =
             1             2            34            54            55            78            78            99

ind =
             4             1             5             2             8             6             3             7
  ```
