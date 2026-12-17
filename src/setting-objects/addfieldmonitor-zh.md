---
title: addfieldmonitor
description: 介绍对象设置中 `addfieldmonitor` 命令的用途、语法和示例。
keywords: addfieldmonitor,Setting Objects,对象设置
businessId: Script-Commands_addfieldmonitor
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addfieldmonitor

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**Description**
Adds a frequency-domain field and power monitor to the simulation environment.

**Syntax**
|Code|Function|
|:---|:---|
|`addfieldmonitor;`|Adds a frequency-domain field and power monitor to the simulation environment.|
|`addfieldmonitor(x_pos, y_pos, z_pos);`|Adds a frequency-domain field and power monitor with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m) to the simulation environment.|

**See also**
[`addpowermonitor`](addpowermonitor-zh.md), [`addtimemonitor`](addtimemonitor-zh.md), [`addindexmonitor`](addindexmonitor-zh.md)
