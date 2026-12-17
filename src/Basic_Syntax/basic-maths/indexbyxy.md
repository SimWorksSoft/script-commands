---
title: indexbyxy
description: Returns designated elements according to input vectors x, y.
keywords: indexbyxy,Basic Maths,基础数学
businessId: Script-Commands_indexbyxy
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# indexbyxy

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns designated elements according to input vectors *x, y*.

The `indexbyxy` function will call the `sort` function to sort *x, y* and get the index 
information ( *y.ind, x.ind* ) returned by `sort` function. Then returns the elements indexed by *y.ind, x.ind*, namely *fyx(y.ind, x.ind)*.

**Syntax**
|Code|Function|
|:---|:---|
|`out = indexbyxy(y, x, fyx);`|Returns designated elements according to input vectors *y, x*.|

**Example**

```msf
fyx = rand(3,3)
y = [1, 3, 2];
x = [1, 2];

out = indexbyxy(y, x, fyx)


```

Result:
```msf
fyx =
   0.225171864   0.400170177   0.252445549
   0.861157596   0.995036304   0.926949918
    0.63800782   0.225752905     0.1726145
out =
   0.225171864   0.252445549   0.400170177
   0.861157596   0.926949918   0.995036304
```
