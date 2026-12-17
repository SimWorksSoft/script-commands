---
title: insertsweep
description: Inserts a sweep item as a parent to an existing analysis item. The existing item becomes a child of the newly inserted sweep. The outer item can be a parameter...
keywords: insertsweep,Setting Objects,对象设置
businessId: Script-Commands_insertsweep
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# insertsweep

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Inserts a sweep item as a parent to an existing analysis item. The existing item becomes a child of the newly inserted sweep.
The outer item can be a parameter sweep or an S-matrix sweep, the optimization cannot be used as an outer sweep.

**Syntax**
|Code|Function|
|:---|:---|
|`insertsweep('name', type);`|Inserts an outer parameter sweep around 'name'. If type is not provided, by default type 0 will be applied to inserts an outer parameter sweep.|

The meanings of the parameters in the above tabulation are illustrated as following:
|Name|Type|Default|Description|
|:---:|:---:|:---:|:---|
|name|struct|-|`name` is the absolute name of the existing analysis item.
|type|number|0|`type = 0` for an outer parameter sweep, `type = 2` for an outer S-matrix sweep, other values are invalid.|

**Example**
```msf
addsweep(0);
setsweep('sweep', 'name', 'inner');
insertsweep('inner');               # outer parameter sweep
setsweep('sweep_1', 'name', 'outer');
```

**See also**
[`addsweep`](addsweep.md), [`deletesweep`](deletesweep.md), [`setsweep`](setsweep.md)
