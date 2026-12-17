---
title: updateindexmonitor
description: 介绍对象设置中 `updateindexmonitor` 命令的用途、语法和示例。
keywords: updateindexmonitor,Setting Objects,对象设置
businessId: Script-Commands_updateindexmonitor
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# updateindexmonitor

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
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
