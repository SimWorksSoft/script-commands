---
title: length
description: 介绍基础数学中 `length` 命令的用途、语法和示例。
keywords: length,Basic Maths,基础数学
businessId: Script-Commands_length
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# length

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns the length of an object.

**Syntax**
|Code|Function|
|:---|:---|
|`out = length ( A );`|Returns the length of an object *A*. The parameter *A* can be vector, matrix(returns `max (size ( A ))`), struct(returns number of elements) or cell.|

For different object, `length` function returns different result:
- numeric
For numeric input like matrix, `length` returns `max( size(A) )`.

- struct
For struct input, `length` returns number of elements of struct.

- cell
For cell input, `length` returns `max( size(A) )`.

**Example**

```msf
b = rand(2,3);
out = length(b) # return max( size(b) )
```
Result:

```msf
out = 
        3
```

**See also**
[`size`](size-zh.md)
