---
title: selectpartial
description: Selects all the objects with a common partial name.
keywords: selectpartial,Setting Objects,对象设置
businessId: Script-Commands_selectpartial
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# selectpartial

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Selects all the objects with a common partial name.

**Syntax**
|Code	|Function|
|:---|:---|
|`selectpartial('partialname');`|Selects any objects where '*partialname*' can be found in the object name provided the object is not in a group or solver.|
|`selectpartial('slovername::partialname');`|Selects any objects where '*partialname*' can be found in the object name provided the object is in a solver.|
|`selectpartial('partialgroupname::partialname');`|Selects any objects where '*partialgroupname*' can be found in the group name and '*partialname*' can be found in the object name.|

**Example**
Select all 2D structures and move them to a new group
```msf
addrect;      #name: Rectangle
add2drect;    #name: 2D Rectangle
add2dpoly;    #name: 2D Polygon
selectpartial('2D');        #select structures whose names include "2D"
addtogroup('NewGroup');     #group name: NewGroup
selectpartial('New::2D');   #the group name also can be partial
copy();   #both 2D Rectangle and 2D Polygon will be copied
```

**see also**
[`select`](select.md), [`selectall`](selectall.md)
