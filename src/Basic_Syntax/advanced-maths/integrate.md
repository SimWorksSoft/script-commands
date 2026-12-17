---
title: integrate
description: Calculates nD integral.
keywords: integrate,Advanced Maths,高等数学
businessId: Script-Commands_integrate
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: advanced-maths
editor: markdown
dateCreated: 2024-01-05T07:43:53.430Z
---

# integrate

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Calculates nD integral. 

**Syntax**
|Code|Function|
|:---|:---|
|`I = integrate(A, n, x1);`|Calculates the integral in the specified dimension of *A* designated by *n* according to the corresponding position vector *x1* for that dimension.|
|`I = integrate(A, d, x1, x2, ...);`|Calculates the  integral in the specified dimensions  of *A* designated by vector *d*  respectively according to the corresponding position vectors *x1*, *x2*, ... for those dimensions.|

**Example**

Example 1:

Calculates the  integral of input 2D data.

```msf

y=[1,2,3;4,5,6];

# (2.5-1)*0.5*1+(2.5-1)*0.5*4
# (2.5-1)*0.5*2+(2.5-1)*0.5*5
# (2.5-1)*0.5*3+(2.5-1)*0.5*6
r = integrate(y,1,[1,2.5])

```

Result:

```msf
r =
        3.75  
        5.25  
        6.75  
```

Example 2:
Calculates  multiple dimensions of integral.

```msf
y=zeros(2,3,2,2);

y(:,:,1,1) = [1,2,3;4,5,6];
y(:,:,2,1) = [7,8,9;10,11,12];
y(:,:,1,2) = [13,14,15;16,17,18];
y(:,:,2,2) = [19,20,21;22,23,24];


# integrate first and third dimensions
r = integrate(y, [1,3], [1,2], [1,4])
```

Result:   

```msf
r =
          16.5          52.5
          19.5          55.5
          22.5          58.5
```
