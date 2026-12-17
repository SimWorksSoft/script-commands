---
title: isreal
description: 介绍基本操作中 `isreal` 命令的用途、语法和示例。
keywords: isreal,Basic Operations,基本操作
businessId: Script-Commands_isreal
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# isreal

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Tests if a matrix is ALL real.

**Syntax**
|Code|Function|
|:---|:---|
|`out = isreal ( A )`|`isreal` tests its argument, A, and returns TRUE (1) if A's elements are all real, or FALSE (0) if any of A's elements are complex.|

**See also**
[`any`](../basic-maths/any-zh.md)
