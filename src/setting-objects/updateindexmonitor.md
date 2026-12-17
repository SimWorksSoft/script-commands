---
title: updateindexmonitor
description: Updates the data of an index monitor.
keywords: updateindexmonitor,Setting Objects,对象设置
businessId: Script-Commands_updateindexmonitor
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# updateindexmonitor

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD)
**Description**
Updates the data of an index monitor.

**Syntax**
|Code|Function|
|:---|:---|
|`updateindexmonitor('monitor_name')`|Updates the data of an index monitor. `updateindexmonitor` provides the data that is exactly the same as the data returned by the simulation run. `updateindexmonitor` only allows one parameter.|

**Example**
Update the data of two index monitors.

```msf
updateindexmonitor('FDTD::Index');  #monitor_name: Index
updateindexmonitor('FDTD::Analysis Group::Index_1');  # Monitor in Analysis Group
```
