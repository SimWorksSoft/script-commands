---
title: addport (FDTD)
description: Adds a port to the port group in the simulation environment. If no port group exists, a port group is created at the same time.
keywords: addport (FDTD),Setting Objects,对象设置
businessId: Script-Commands_addport-fdtd
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addport (FDTD)

[`FDTD`](https://simworks.net/en/solver/FDTD)
**Description**
Adds a port to the port group in the simulation environment. If no port group exists, a port group is created at the same time.

**Syntax**
|Code|Function|
|:---|:---|
|`addport;`|Adds a port to the port group in the simulation environment. If no port group exists, a port group is created at the same time.|
|`addport(x_pos, y_pos, z_pos);`|Adds a port with center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment.|

**See also**
[`addportgroup`](addportgroup.md), [`addmodeport`](addmodeport.md), [`addemeport`](addemeport.md)
