---
title: findnearest
description: 介绍基本操作中 `findnearest` 命令的用途、语法和示例。
keywords: findnearest,Basic Operations,基本操作
businessId: Script-Commands_findnearest
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# findnearest

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Finds the element that nearest the input data.
`findnearest` returns a vector that contains the index of the element that is nearest to the input data, and the difference *Delta_data* between the data and the elements.

**Syntax**
|Code|Function|
|:---|:---|
|`[Ind, Delta_data] = findnearest(data, point);`|Returns a vector *Ind* that contains the index of the element that is nearest to the input data *data*, and the difference *Delta_data* between the data and the elements.|

**Example**
```msf
a = [-1, 4, 1.5, 0.2, -0.2]
[ind, delta] = findnearest(a,0.5)

```
Result:
```msf
a =
            -1             4           1.5           0.2          -0.2
ind =
             4

delta =
          -1.5           3.5             1          -0.3          -0.7

```
