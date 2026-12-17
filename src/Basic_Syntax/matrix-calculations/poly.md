---
title: poly
description: Converts roots to polynomial.
keywords: poly,Matrix Calculations,矩阵运算
businessId: Script-Commands_poly
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# poly

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Converts roots to polynomial.

**Syntax**
|Code| Function|
|:---|:---|
|`p = poly(V);`| When *V* is a vector, returns the coefficients of a polynomial, where each root of the polynomial is an element of *V*.|
|`p = poly(A);`|When *A* is a n-order square matrix, returns N + 1 coefficients of characteristic polynomial of the matrix, $det(λI -A)$.|

**Example**
Example 1:

```msf
# example 1
A = [1 2 3; 4 5 6; 7 8 0];
p = poly(A)
```
Result:
```msf
p =
             1            -6           -72           -27
```
Example 2:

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
Result:
```msf
y =
  -1.136868377e-12 +              0i
```
