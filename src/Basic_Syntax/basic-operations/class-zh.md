---
title: class
description: 介绍基本操作中 `class` 命令的用途、语法和示例。
keywords: class,Basic Operations,基本操作
businessId: Script-Commands_class
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# class

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Returns a string which identifies the type of the object that A represents. Valid classes are num, string, struct, cell, and function.

**Syntax**
|Code|Function|
|:---|:---|
|`out = class( A );`|Identifies the class of *A*.|
|`out = A.class;`|Identifies the class of *A*.|

**Example**

```msf
m = 1;
if(class(m) == 'num') 

   m = m + 1;
end

m
```

Result:

```msf
m =
             2
```

**See also**
[`show`](show-zh.md), [`type`](type-zh.md)
