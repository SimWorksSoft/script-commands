---
title: floor
description: 介绍基础数学中 `floor` 命令的用途、语法和示例。
keywords: floor,Basic Maths,基础数学
businessId: Script-Commands_floor
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# floor

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns the largest integer not greater than the argument. If the argument is a matrix, then the floor operation is performed on an element-by-element basis.

**Syntax**
|Code| Function |
|:---|:---|
|`out = floor(X);`|Returns the largest integer not greater than the argument. If the argument is a matrix, then the floor operation is performed on an element-by-element basis.|

**Example**
```msf
X = [-1.5, 2.3; 1.5 ,0]

out = floor(X)
```

Result:
```msf
X =
          -1.5           2.3
           1.5             0
out =
            -2             2
             1             0

```

**See also**
[`ceil`](ceil-zh.md)
