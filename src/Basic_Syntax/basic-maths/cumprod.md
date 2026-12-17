---
title: cumprod
description: Computes the running or cumulative product of the input.
keywords: cumprod,Basic Maths,基础数学
businessId: Script-Commands_cumprod
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# cumprod

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Computes the running or cumulative product of the input.

**Syntax**
|Code| Function |
|:---|:---|
|`out = cumprod ( A );`|Computes the running or cumulative product of the input *A*. If the input is a rectangular matrix, then the cumulative product operation is performed over each column of the matrix respectively.|

**Example**

```msf
a = 1:4 
b = cumprod (a) 
```
Result:
```msf
a =
             1             2             3             4
b =
             1             2             6            24
```
**See also**
[`cumsum`](cumsum.md)
