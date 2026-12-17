---
title: squeeze
description: Removes singleton dimensions.
keywords: squeeze,Basic Maths,基础数学
businessId: Script-Commands_squeeze
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# squeeze

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Removes singleton dimensions.

**Syntax**
|Code| Function|
|:---|:---
|`squeeze(A)`| Returns an array with the same elements as A, but with all singleton dimensions removed.|

**Example**

code: 

``` msf
a=[1,2,3]
a(:,:,2) = [4,5,6]  # matrix size is 1-3-2 
b=squeeze(a)        # matrix size is 3-2
```

Result:
```msf
a =
             1             2             3
a(:,:,1) =
             1             2             3

a(:,:,2) =
             4             5             6
b =
             1             4
             2             5
             3             6
```
