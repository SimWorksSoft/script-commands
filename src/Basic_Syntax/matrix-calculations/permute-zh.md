---
title: permute
description: 介绍矩阵运算中 `permute` 命令的用途、语法和示例。
keywords: permute,Matrix Calculations,矩阵运算
businessId: Script-Commands_permute
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# permute

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
重新排列 N 维数组的维度。

此函数可按指定顺序重新排列矩阵的维度，可视为转置操作的推广。输入 *Order* 中的所有元素必须是互不相同的实正整数。
如果输入 *Order* 为 [k, m, n, ... ]，则输出矩阵 *B* 的尺寸将为 k * m * n * ... 。
并且输出矩阵 *B* 的第 i 维对应输入矩阵 *A* 的第 Order(i) 维。

**语法**
|代码|功能|
|:---|:---|
|` B = permute(A, order);`|重新排列 N 维数组的维度。|

**示例**
```msf
# create matrix A
A = [1, 2, 3;...
    -2, 5, -3 ];
 
# use permute to transpose matrix A
# the 1st dimension of B is the 2nd (Order(1)) dimension of A
# the 2nd dimension of B is the 1st (Order(2)) dimension of B 
Order = [2, 1]; 
B =  permute(A, Order)    
```

结果：
```msf
A =
             1             2             3
            -2             5            -3
B =
             1            -2
             2             5
             3            -3
```
