---
title: getelectric
description: 介绍数据获取中 `getelectric` 命令的用途、语法和示例。
keywords: getelectric,Getting Data,数据获取
businessId: Script-Commands_getelectric
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getelectric

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`EME`](https://simworks.net/solver/EME)
**Description**
Gets square of the electric field amplitude from the designated monitor.

**Syntax**
|Code	|Function|
|:---|:---|
|`getelectric('monitor_name');`|Gets square of the electric field amplitude from the monitor named *'monitor_name'* .|

**Example**
Gets square of the electric field amplitude from the FDFP monitor named 'Global Field' in FDTD.

```msf
E_mag = getelectric('FDTD::Global Field');
```

**See also**
[`getmagnetic`](getmagnetic-zh.md)
