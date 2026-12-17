---
title: addsidewallarc
description: Adds a partial ring with two curved sidewalls tilted at a specific angle to the simulation environment according to the current view plane in the composite...
keywords: addsidewallarc,Setting Objects,对象设置
businessId: Script-Commands_addsidewallarc
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsidewallarc

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a partial ring with two curved sidewalls tilted at a specific angle to the simulation environment according to the current view plane in the composite viewer window.
For example, if the current view plane is ZX plane, `addsidewallarc` function will constitute a partial ring structure whose top and bottom are parallel to the ZX plane. 

**Syntax**
|Code|Function |
|:---|:---|
|`addsidewallarc;`|Adds a partial ring with two slanted and curved sidewalls to the simulation environment according to the current view plane in the composite viewer window.|
|`addsidewallarc(x_pos, y_pos, z_pos);`|Adds a partial ring with two slanted and curved sidewalls to the simulation environment according to the current view plane in the composite viewer window and specifies the center position *x_pos*, *y_pos*, *z_pos*(unit: m).|

**See also**
[`addarcwaveguide`](addarcwaveguide.md)
