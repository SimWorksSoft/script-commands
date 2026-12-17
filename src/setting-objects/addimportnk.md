---
title: addimportnk
description: Adds an (n,k) material import structure to the simulation. This structure supports configuration via scripting commands (e.g., get, set).
keywords: addimportnk,Setting Objects,对象设置
businessId: Script-Commands_addimportnk
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addimportnk

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)

**Description**

Adds an (n,k) material import structure to the simulation. This structure supports configuration via scripting commands (e.g., `get`, `set`).

**Syntax**

| Code | Function |
| :--- | :--- |
| `addimportnk;` | Adds an (n,k) material import structure with default properties to the simulation. |
| `addimportnk(x_pos, y_pos, z_pos);` | Adds an (n,k) material import structure centered at the specified coordinates `(x_pos, y_pos, z_pos)` (units: meters). |

**See also**
[`addpoly`](addpoly.md)
