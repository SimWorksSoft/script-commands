---
title: sort2
description: 介绍基础数学中 `sort2` 命令的用途、语法和示例。
keywords: sort2,Basic Maths,基础数学
businessId: Script-Commands_sort2
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# sort2

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Rearranges matrix according to the given index.

**Syntax**
|Code|Function|
|:---|:---|
|`[fxy2,xs,ys] = sort2(fyx, y, x);`|Rearranges matrix according to the given index.|

**Example**

```msf
aa = [1,2,3;4,5,6;3,1,4]

sort2( aa, [1,2,3],[1,3,2] )
```
Result:

```msf
aa =
             1             2             3
             4             5             6
             3             1             4
val =
             1             2             3
             3             1             4
             4             5             6


```

**See also**
[`sort`](sort-zh.md)
