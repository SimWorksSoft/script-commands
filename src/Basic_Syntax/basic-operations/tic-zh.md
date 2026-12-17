---
title: tic
description: 介绍基本操作中 `tic` 命令的用途、语法和示例。
keywords: tic,Basic Operations,基本操作
businessId: Script-Commands_tic
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# tic

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Starts the timer.

**Syntax**
|Code| Function|
|:---|:---|
|`tic( )`|Internally marks the time at which it was invoked. To measure elapsed time, use `tic` in conjunction with `toc`.|

**Example**

```msf
tic();
a = rand(100,100);
eig(a);
toc()
```

The above would measure the time spent generating the 100x100 random matrix, and calculating the eigenvectors and eigenvalues.

**See also**
[`toc`](toc-zh.md)
