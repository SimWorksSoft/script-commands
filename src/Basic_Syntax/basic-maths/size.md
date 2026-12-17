---
title: size
description: The size function returns the size of the input argument.
keywords: size,Basic Maths,基础数学
businessId: Script-Commands_size
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# size

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
[`length`](length.md), [`show`](../basic-operations/show.md)
