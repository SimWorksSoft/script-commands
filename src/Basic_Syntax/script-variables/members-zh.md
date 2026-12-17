---
title: members
description: 介绍变量和常量中 `members` 命令的用途、语法和示例。
keywords: members,Script Variables,变量和常量
businessId: Script-Commands_members
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# members

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**Description**
Determines which attributes a variable has.

The `members` function takes a variable as an argument (L), and returns a string-vector containing the object's member names.

For example: 
`x = members ($$)`  will create a row-vector and assign it to x. The row-vector will contain the names of all the elements in the global-symbol-table.

The `members` function is probably most useful when used in conjunction with for-loops. The result of `members` can be used as the loop index, allowing users to operate on the elements of an object. 

**Syntax**
|Code| Function|
|:---|:---|
|`members(var)`|Determines which attributes the variable *var* has.|
|`out = members ( L )`|Returns an object's member names.|

**Example**
```msf
a = ones(3,4);
members(a)

```

Result :
```msf
val =
nr  nc  n  class  type  storage  

```

```msf
a = rand(2, 3)

members( a )
```

Result:

```msf
a =
   0.399200201  -0.277332842 -0.0150899477
   -1.76820695   0.611103237   0.456874043
val =
nr  nc  n  class  type  storage  
```

**See also**
[`dot(.)`](dot-operator-zh.md), [`type`](../basic-operations/type-zh.md)
