---
title: class
description: Returns a string which identifies the type of the object that A represents. Valid classes are num, string, struct, cell, and function.
keywords: class,Basic Operations,基本操作
businessId: Script-Commands_class
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# class

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
[`show`](show.md), [`type`](type.md)
