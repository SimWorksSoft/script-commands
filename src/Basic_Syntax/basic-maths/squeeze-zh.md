---
title: squeeze
description: 介绍基础数学中 `squeeze` 命令的用途、语法和示例。
keywords: squeeze,Basic Maths,基础数学
businessId: Script-Commands_squeeze
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# squeeze

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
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
