---
title: removefromgroup
description: Removes the selected object from group, structure group or analysis group. For analysis groups, only FDTD and FDFD are supported.
keywords: removefromgroup,Setting Objects,对象设置
businessId: Script-Commands_removefromgroup
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# removefromgroup

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Removes the selected object from group, structure group or analysis group.
For analysis groups, only FDTD and FDFD are supported.

**Syntax**
|Code|Function|
|:---|:---|
|`removefromgroup;`|Removes the selected object from group, structure group or analysis group.|

**Example**
Remove the rectangle name 'Rectangle_1' from group named 'Group'.
```msf
select('Group::Rectangle_1');
removefromgroup;
```

**See also**
[`addtogroup`](addtogroup.md)
