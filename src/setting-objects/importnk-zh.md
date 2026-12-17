---
title: importnk
description: 介绍对象设置中 `importnk` 命令的用途、语法和示例。
keywords: importnk,Setting Objects,对象设置
businessId: Script-Commands_importnk
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# importnk

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**Description**

Imports refractive index data into the currently selected (n,k) material structure from a `.txt` file, specified by its file path.

**Syntax**

| Code | Function |
| :--- | :--- |
| `importnk('file_path', 'file_units', x0, y0, z0, reverse_index);` | Imports refractive index data from the specified file. `file_path`: Required. Path to the data file. `file_units`: Optional. Unit of the imported data. Valid strings: m, cm, mm, um, nm, pm, fm.  `x0`/`y0`/`z0`: Optional. Sets the position of the data origin within the global coordinate system. `reverse_index`: Optional. Set to 1 to enable _Import as Mkji instead of Mijk_ , which reverses the data reading order.  |

**See also**
[`importnk2`](importnk2-zh.md)
