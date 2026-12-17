---
title: getmagnetic
description: 介绍数据获取中 `getmagnetic` 命令的用途、语法和示例。
keywords: getmagnetic,Getting Data,数据获取
businessId: Script-Commands_getmagnetic
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getmagnetic

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`EME`](https://simworks.net/solver/EME)
**Description**
Gets square of the magnetic field amplitude from the designated monitor.

**Syntax**
|Code	|Function|
|:---|:---|
|`getmagnetic('monitor_name');`|Gets square of the magnetic field amplitude from the monitor named *'monitor_name'* .|

**Example**
Gets square of the magnetic field amplitude from the FDFP monitor named 'Global Field' in FDTD.

```msf
H_mag = getmagnetic('FDTD::Global Field');
```

**See also**
[`getelectric`](getelectric-zh.md)
