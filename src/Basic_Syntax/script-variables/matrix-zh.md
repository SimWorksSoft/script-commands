---
title: matrix
description: 介绍变量和常量中 `matrix` 命令的用途、语法和示例。
keywords: matrix,Script Variables,变量和常量
businessId: Script-Commands_matrix
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# matrix

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
矩阵类型数据的创建、运算和示例。

**语法**
|代码|功能|
|:---|:---|
|`m = [a11, a12,... ; a21, a22,...];`|使用指定数据创建一个矩阵。符号 *,* 用于分隔不同的列，符号 *;* 用于分隔不同的行。|
|`m = [m_1, m_2];`|通过按列拼接现有矩阵创建新矩阵。|
|`m = [m_1; m_2];`|通过按行拼接现有矩阵创建新矩阵。|

**运算**
矩阵算术运算：

|运算|描述|
|:---|:---|
|`A + B`|按元素相加|
|`A - B`|按元素相减|
|`A * B`|矩阵乘法|
|`A .* B`|按元素相乘|
|`A / B`|右除|
|`A ./ B`|按元素右除|
|`A \ B`|左除（求解 `Ax = B`）|
|`A .\ B`|按元素左除|

矩阵操作（获取或赋值矩阵元素）：

|运算|描述|
|:---|:---|
|`A(:)`|将矩阵强制转换为列向量。|
|`A(:, n)`|获取或赋值矩阵中某一列的元素。|
|`A(m, :)`|获取或赋值矩阵中某一行的元素。|
|`A(: , m , :) = []`|删除选定的维度。使用时，索引中只能有一个非全选索引，例如 `A(:, 1, :) = []` 是允许的，而 `A(:, 1, 2) = []` 是不允许的。|

**示例**
示例 1：
使用现有矩阵创建新矩阵。
```msf
a = [1, 2]; 
b = [3; 4]; 
c = [ [a; a], [b, b] ]
```
结果：
```msf  
c =
             1             2             3             3
             1             2             4             4
```

示例 2：
创建不同维度的矩阵。
```msf
# 1-dimensional row vector
vector_row = [1, 2, 3, 4];
# 1-dimensional column vector
vector_col = [1; 2; 3; 4];  
# 4*4 matrix
matrix_4_4 = [1, 2, 3, 4; 1, 2, 3, 4; 1, 2, 3, 4; 1, 2, 3, 4];  
# 4-dimensional matrix
E = zeros(50,40,30,5);
```

示例 3：
获取并删除矩阵中的指定元素：

```msf
A = [1, 2 ; 3, 4 ; 5, 6]

a = A(2 , :) # get elements in the second row
A(2, :) = [] # delete the second row
 
```
结果：
```msf
A =
             1             2
             3             4
             5             6
             
a =
             3             4
             
A =
             1             2
             5             6

```
