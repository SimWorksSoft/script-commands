---
title: shiftselect
description: Performs an additive multi‑selection of objects. Adds more objects to the current selection without deselecting existing ones. Supports filtering by name or...
keywords: shiftselect,Setting Objects,对象设置
businessId: Script-Commands_shiftselect
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# shiftselect

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)

**Description**

Performs an additive multi‑selection of objects. Adds more objects to the current selection without deselecting existing ones.  
Supports filtering by `name` or `type` with the same syntax as `select`.

**Syntax**

| Code | Function |
| :--- | :--- |
| `shiftselect;` | Extends selection based on default rules. |
| `shiftselect('object_name');` | Adds the object named *'object_name'*. Equivalent to `shiftselect('name','object_name')`. |
| `shiftselect('param1','param2');` | Parameters follow the same rules as in `select` (see `select` documentation). |

**Note** Can only multi‑select items within the same group.

**See also**
[`select`](select.md), [`shiftselectpartial`](shiftselectpartial.md)
