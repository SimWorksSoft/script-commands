---
title: addpowermonitor
description: 介绍对象设置中 `addpowermonitor` 命令的用途、语法和示例。
keywords: addpowermonitor,Setting Objects,对象设置
businessId: Script-Commands_addpowermonitor
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addpowermonitor

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**Description**
Adds a frequency-domain field and power monitor to the simulation environment.

**Syntax**
|Code|Function|
|:---|:---|
|`addpowermonitor;`|Adds a frequency-domain field and power monitor to the simulation environment.|
|`addpowermonitor(x_pos, y_pos, z_pos);`|Adds a frequency-domain field and power monitor with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment.|

**See also**
[`addfieldmonitor`](addfieldmonitor-zh.md), [`addtimemonitor`](addtimemonitor-zh.md), [`addindexmonitor`](addindexmonitor-zh.md)
