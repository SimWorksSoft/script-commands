---
title: getnumber
description: Returns the number of selected objects in object tree.
keywords: getnumber,Getting Data,数据获取
businessId: Script-Commands_getnumber
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getnumber

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Returns the number of selected objects in object tree.

**Syntax**
|Code|	Function|
|:---|:---|
|`getnumber`|Returns the number of selected objects in object tree.|

**Example**

Add three objects and select them.
```msf
addpoly;
addrect;
addcircle;

selectall; # select three objects

getnumber

```

Result :
```msf
val =
             3

```

**See also**
[`select`](../setting-objects/select.md)
