---
title: eig
description: Computes the eigenvectors and eigenvalues of the input matrix.
keywords: eig,Matrix Calculations,矩阵运算
businessId: Script-Commands_eig
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: matrix-calculations
editor: markdown
dateCreated: 2024-01-05T07:45:04.364Z
---

# eig

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the eigenvectors and eigenvalues of the input matrix.

**Syntax**
|Code| Function|
|:---|:---|
|`[vec,val]=eig(A);`| Returns *val* and *vec* which are the eigenvalues and eigenvectors of matrix *A*. `eig` checks for symmetry in *A*, and uses the appropriate solver.|
|`[vec,val]=eig(A,B);`|Computes the eigenvectors and eigenvalues of *A* and *B*. Where A * x=lambda * B * x. The eigenvalues and eigenvectors are returned in *val* and *vec*. `eig` checks for symmetry in *A* and *B* and uses the appropriate solver. Uses the LAPACK subroutines DSYEV/ZHEEV or DGEEV/ZGEEV.|
|`e=eig(A);`|Returns a column vector containing the eigenvalues of matrix *A*.|
|`e=eig(A,B);`|Returns a column vector containing the generalized eigenvalues of matrices *A* and *B*.|

**Example**

The generalized eigenvalue problem arises quite regularly in structures. From the second order differential equations describing a lumped mass system arise $M$ and $K$, coefficient matrices representing the mass and stiffness of the various physical degrees of freedom. The equations are formulated as follows:

$$ M * dx^2/dt^2 + K * x = F $$

Which leads to the eigenvalue problem:

$$K*v = w^2 * M * v$$

For a two degree of freedom system we might have:

```msf
m = eye(2,2);
k = [5,1;1,5];
[vec , val] = eig(k, m);
          
# Test the solution
          
k * vec[:,1]    
val[1] * m * vec[:,1]
``` 

Result:
```msf
val =
   -2.82842712
    2.82842712
val =
   -2.82842712
    2.82842712
```

Show the properties of the solution.
```msf
          
# Properties of the solution

vec' * m * vec
 
          
vec' * k * vec

```
Result:
```msf
val =
             1             0
             0             1
val =
             4             0
             0             6
```

The eigenvalues and vectors are sometimes obtained by converting the generalized problem into a standard eigenvalue problem (this is only feasible under certain conditions).
