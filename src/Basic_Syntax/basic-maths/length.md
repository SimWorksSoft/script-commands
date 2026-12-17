---
title: length
description: Returns the length of an object.
keywords: length,Basic Maths,基础数学
businessId: Script-Commands_length
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-maths
editor: markdown
dateCreated: 2024-01-05T07:46:39.145Z
---

# length

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the length of an object.

**Syntax**
|Code|Function|
|:---|:---|
|`out = length ( A );`|Returns the length of an object *A*. The parameter *A* can be vector, matrix(returns `max (size ( A ))` ), struct(returns number of elements) or cell.|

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
[`size`](size.md)
