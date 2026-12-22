---
title: eig
description: 介绍矩阵运算中 `eig` 命令的用途、语法和示例。
keywords: eig,Matrix Calculations,矩阵运算
businessId: Script-Commands_eig
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# eig

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
计算输入矩阵的特征向量和特征值。

**语法**
|代码| 功能|
|:---|:---|
|`[vec, val]=eig(A);`| 返回矩阵 *A* 的特征值 *val* 和特征向量 *vec*。`eig` 会检查 *A* 的对称性，并选用合适的求解器。|
|`[vec, val]=eig(A, B);`|计算 *A* 和 *B* 的特征向量和特征值，满足 A * x=lambda * B * x。特征值和特征向量分别返回在 *val* 和 *vec* 中。`eig` 会检查 *A* 和 *B* 的对称性并选用合适的求解器。使用 LAPACK 子程序 DSYEV/ZHEEV 或 DGEEV/ZGEEV。|
|`e=eig(A);`|返回包含矩阵 *A* 特征值的列向量。|
|`e=eig(A, B);`|返回包含矩阵 *A* 和 *B* 广义特征值的列向量。|

**示例**

广义特征值问题在结构力学中十分常见。描述集中质量系统的二阶微分方程会引出系数矩阵 $M$ 和 $K$，分别表示各物理自由度的质量和刚度。方程形式如下：

$$ M * dx^2/dt^2 + K * x = F $$

由此可导出特征值问题：

$$K*v = w^2 * M * v$$

对于一个两自由度系统，我们可以有：

```msf
m = eye(2,2);
k = [5,1;1,5];
[vec , val] = eig(k, m);
          
# Test the solution
          
k * vec[:,1]    
val[1] * m * vec[:,1]
``` 

结果：
```msf
val =
   -2.82842712
    2.82842712
val =
   -2.82842712
    2.82842712
```

展示解的性质。
```msf
          
# Properties of the solution

vec' * m * vec
 
          
vec' * k * vec

```
结果：
```msf
val =
             1             0
             0             1
val =
             4             0
             0             6
```

特征值和特征向量有时可通过将广义特征值问题转化为标准特征值问题来求解（这仅在特定条件下可行）。
