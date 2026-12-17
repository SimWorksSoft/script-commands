---
title: ceil
description: 介绍基础数学中 `ceil` 命令的用途、语法和示例。
keywords: ceil,Basic Maths,基础数学
businessId: Script-Commands_ceil
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# ceil

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns the smallest integer not less than the input argument.

**Syntax**
|Code| Function |
|:---|:---|
|`out = ceil ( a );`|Returns the smallest integer not less than the input argument. If the argument is a matrix, then the ceil operation is performed on an element-by-element basis.|

**Example**
```msf
b = rand(2, 3).*10

out = ceil( b )
```
Result:
```msf
b =
     7.4853313     6.4248842   0.889701694
    3.85106683    7.78148055    7.96419024
out =
             8             7             1
             4             8             8
```
