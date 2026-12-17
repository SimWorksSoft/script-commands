---
title: addmonitor2dataset
description: 介绍对象设置中 `addmonitor2dataset` 命令的用途、语法和示例。
keywords: addmonitor2dataset,Setting Objects,对象设置
businessId: Script-Commands_addmonitor2dataset
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addmonitor2dataset

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**Description**
Adds the field data *E, H* in the designated monitor to a dataset as the function of position and wavelength.

**Syntax**
|Code|Function|
|:---|:---|
|`addmonitor2dataset('monitor_name')`|Returns a dataset containing all field data in the designated monitor. |

**Example**
Add the field data *E, H* in the FDFP monitor named 'FDFP_Monitor' to a dataset.
```msf
EM = addmonitor2dataset('FDTD::FDFP_Monitor')
```

Result:
```msf
EM =
E ,H vs x, y, z, lambda/f
```
