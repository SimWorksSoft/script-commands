---
title: addsidewallbezier
description: 介绍对象设置中 `addsidewallbezier` 命令的用途、语法和示例。
keywords: addsidewallbezier,Setting Objects,对象设置
businessId: Script-Commands_addsidewallbezier
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsidewallbezier

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**Description**
Adds a curved waveguide with sidewalls curved by specific Bezier to the simulation environment according to the current view plane in the composite viewer window.

**Syntax**
|Code|Function|
|:---|:---|
|`addsidewallbezier;`|Adds a curved waveguide with sidewalls curved by specific Bezier to the simulation environment according to the current view plane in the composite viewer window.|
|`addsidewallbezier(x_pos, y_pos, z_pos);`|Adds a curved waveguide with sidewalls curved by specific Bezier to the simulation environment according to the current view plane in the composite viewer window and specifies the center position *x_pos*, *y_pos*, *z_pos*(unit: m).|

**See also**
[`addsidewallarc`](addsidewallarc-zh.md)
