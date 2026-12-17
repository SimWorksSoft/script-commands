---
title: .
description: Views attributes of the specified variable.
keywords: .,Script Variables,变量和常量
businessId: Script-Commands_dot-operator
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# .

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Views attributes of the specified variable.

**Syntax**
|Code| Function|
|:---|:---|
|`s = var.attr;`|Views attribute *attr* of the specified variable *var*.|

The following list lists the meaning of  default attributes:
|Attribute|Meaning|
|:---|:---|
|nr|number of rows of matrix|
|nc|number of columns of matrix|
|ndims|dimensions count(multidimensional matrix)|
|dims|dimension size(multidimensional matrix)|
|n|total number of matrix elements|
|nnz|number of non-zero elements(sparse matrix)|
|class|class of variable|
|type|type of variable|
|storage|storage mode of matrix|
|file|file path(user-function)|

**Example**
```msf
b = ones(3,4);
members( b )
b.nr # view rows of a

```

Result :
```msf
val =
nr  nc  n  class  type  storage  
val =
             3
```
**See also**
[`members`](members.md)
