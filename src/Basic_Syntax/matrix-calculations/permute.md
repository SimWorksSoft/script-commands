---
title: permute
description: Rearranges dimensions of N-D array.
keywords: permute,Matrix Calculations,矩阵运算
businessId: Script-Commands_permute
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# permute

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Rearranges dimensions of N-D array.

This function can rearrange dimensions of a matrix according to the specified order, which can be seen as the generalization of transposition. All the elements of the input *Order* must be unique, real, positive, integer values. 
If the input *Order* is [k, m, n, ... ], the size of the output matrix *B* will be k * m * n * ... .
And the ith dimension of the output matrix *B* is the Order(i)th dimension of the input matrix *A* .

**Syntax**
|Code|Fucntion|
|:---|:---|
|` B = permute(A, order);`|Rearranges dimensions of N-D array.|

**Example**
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

Result:
```msf
A =
             1             2             3
            -2             5            -3
B =
             1            -2
             2             5
             3            -3
```
