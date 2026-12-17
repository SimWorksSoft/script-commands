---
title: setnamed
description: 介绍对象设置中 `setnamed` 命令的用途、语法和示例。
keywords: setnamed,Setting Objects,对象设置
businessId: Script-Commands_setnamed
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setnamed

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Sets the property of named objects.

**Syntax**
|Code	|Function|
|---|---|
|`setnamed('object_name')`|Lists all properties of selected object that can be modified.|
|`setnamed('object_name', 'property_name', value);`|Sets the property *'property_name'* of object *'object_name'* to *value* .|
|`setnamed('group_name::name', 'property_name', value)`|Sets the property *'property_name'* of object *'object_name'* in FDTD or group named *'group_name'* to *value* .|

**Example**

Set property 'x span' of the object named 'new_rectangle' to 5e-6 (m).
```msf
setnamed('new_rectangle', 'x span', 5e-6); # unit: m
```

Disable the 'base on source setting' option of the FDFP Monitor named 'T' in FDTD.
```msf
setnamed('FDTD::T', 'base on source setting', 0);
```

**See also**
[`set`](set-zh.md), [`select`](select-zh.md)
