---
title: poly
description: 介绍矩阵运算中 `poly` 命令的用途、语法和示例。
keywords: poly,Matrix Calculations,矩阵运算
businessId: Script-Commands_poly
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# poly

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
将根转换为多项式。

**语法**
|代码| 功能|
|:---|:---|
|`p = poly(V);`|当 *V* 为向量时，返回以 *V* 中各元素为根的多项式系数。|
|`p = poly(A);`|当 *A* 为 n 阶方阵时，返回该矩阵特征多项式 $det(λI -A)$ 的 N + 1 个系数。|

**示例**
示例 1：

```msf
# example 1
A = [1 2 3; 4 5 6; 7 8 0];
p = poly(A)
```
结果：
```msf
p =
             1            -6           -72           -27
```
示例 2：

```msf
# example 2
A = [1 8 -10; -4 2 4; -5 2 8];
p = poly(A);  
e = eig(A);

deg = length(p);

r = e(1);
y = 0;


for k = 1 : deg
    
    y = y +  p(deg + 1 - k) * (r^(k-1));
            
end    
  
y  
```
结果：
```msf
y =
  -1.136868377e-12 +              0i
```
