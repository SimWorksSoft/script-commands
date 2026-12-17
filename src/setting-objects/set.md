---
title: set
description: Sets the property of the selected object.
keywords: set,Setting Objects,对象设置
businessId: Script-Commands_set
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# set

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the property of the selected object.

**Syntax**
|Code|Function|
|:---|:---|
|`set`|Lists all properties of the selected object that can be modified. |
|`set('property_name', value);`|Sets property named *'property_name'* of the selected object to *value* .|
|`set('property_name', value, k);`|Sets property named *'property_name'* of the *k* th object to *value* when multiple objects are selected. The objects are ordered by their location in the object tree. The uppermost selected object is given the index 1, and the index numbers increase as you go down the tree. |

**Example**

Set property 'x span' of selected object to 5e-6(m).
```msf
set('x span', 5e-6);    # unit: m
```

Set property 'name' of selected object to 'new_rectangle'.
```msf
set('name', 'new_rectangle');
```
Disable 'base on source setting' option of selected object.
```msf
set('base on source setting', 0);
```
Set vertices of selected polygon using matrix.
```msf
addpoly;        # add polygon structure
theta=linspace(0, 2*pi, 6);
theta=theta(1: 5);  
x=cos(theta)*1e-6;  # x (unit: m)
y=sin(theta)*1e-6;  # y (unit: m)
V=[x; y];        # vertices 

set('vertices', V);

```

**See also**
[`setnamed`](setnamed.md), [`select`](select.md), [`selectall`](selectall.md)
