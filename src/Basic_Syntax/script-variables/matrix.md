---
title: matrix
description: Matrix type data creation, operation, and example.
keywords: matrix,Script Variables,变量和常量
businessId: Script-Commands_matrix
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# matrix

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Matrix type data creation, operation, and example.

**Syntax**
|Code|Function|
|:---|:---|
|`m = [a11, a12,... ; a21, a22,...];`|Creates a matrix with designated data. The *,* symbol means the separation of different columns, while the *;* means the separation of different rows. |
|`m = [m_1, m_2];`|Creates the new matrix by combining the columns of the existing matrix. |
|`m = [m_1; m_2];`|Creates the new matrix by combining the rows of the existing matrix.|

**Operation**
Matrix Arithmetic Operations :

|Operation|Description|
|:---|:---|
|`A + B` | element-by-element addition | 
|`A - B` | element-by-element subtraction |
|`A * B` | matrix multiplication |
|`A .* B`| element-by-element matrix multiplication | 
|`A / B` | right-division |
|`A ./ B`| element-by-element right-division |
|`A \ B` | left-division(solve `Ax = B`) |
|`A .\ B`| element-by-element left-division |

Matrix Operations(get or assign elements of matrix) :

|Operation|Description|
|:---|:---|
|`A(:)`    | Forces a matrix into a column vector. |
|`A(:, n)` | Gets or assigns elements of a column from matrix. |
|`A(m, :)` | Gets or assigns elements of a row from matrix. |
|`A(: , m , :) = []`| Deletes the selected dimension. When using this, the index can have only one non-full index like `A(:, 1, :) = []` , while the code `A(:, 1, 2) = []` is not allowed. |

**Example**
Example 1:
Use the existing matrix to create a new matrix.
```msf
a = [1, 2]; 
b = [3; 4]; 
c = [ [a; a], [b, b] ]
```
Result:
```msf  
c =
             1             2             3             3
             1             2             4             4
```

Example 2: 
Create different dimension matrix.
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

Example 3:
Get and delete designated elements of matrix:

```msf
A = [1, 2 ; 3, 4 ; 5, 6]

a = A(2 , :) # get elements in the second row
A(2, :) = [] # delete the second row
 
```
Result:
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
