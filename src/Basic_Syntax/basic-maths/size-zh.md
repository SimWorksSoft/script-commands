---
title: size
description: 介绍基础数学中 `size` 命令的用途、语法和示例。
keywords: size,Basic Maths,基础数学
businessId: Script-Commands_size
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# size

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
The `size` function returns the size of the input argument.

**Syntax**
Code| Function|
|:---|:---|
|`size( A )`|Returns the size of the object *A*.|

For different object, `size` function returns different result:
- numeric
`size` returns a matrix whose 1st element is the number of rows, and whose 2nd element is the number of columns.

- struct 
For struct input, `size` returns number of elements of struct.

- cell
For cell input, `size` returns a matrix whose 1st element is the number of rows, and whose 2nd element is the number of columns.

**See also**
[`length`](length-zh.md), [`show`](../basic-operations/show-zh.md)
