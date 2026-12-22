---
title: min
description: 介绍基础数学中 `min` 命令的用途、语法和示例。
keywords: min,Basic Maths,基础数学
businessId: Script-Commands_min
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# min

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
返回矩阵中包含的最小值。

**语法**
|代码|功能|
|:---|:---|
|`out = min(A);`|返回矩阵中包含的最小值。如果输入 *A* 是向量，则返回其中的最小值。如果输入 *A* 是矩阵，则返回一个包含 *A* 每一列最小值的行向量。|
|`out = min(A, B);`|返回一个与矩阵 *A* 尺寸相同的矩阵。矩阵 *A* 和 *B* 的尺寸必须相同。输出矩阵 *out* 包含 *A* 和 *B* 中对应元素的较小值。|

*注意：*  
当矩阵元素为复数时，将使用绝对值进行比较。

**示例**
```msf
b = [1, 3, -1; 3, 0.5, 6]
out = min(b)

```
结果：
```msf
b =
             1             3            -1
             3           0.5             6
out =
             1           0.5            -1
```

**另见**
[`mini`](mini-zh.md), [`max`](max-zh.md), [`maxi`](maxi-zh.md)
