---
title: addobject
description: Adds any object from the software's built‑in library to the current scene. When called without an argument, returns the complete list of all available objects...
keywords: addobject,Setting Objects,对象设置
businessId: Script-Commands_addobject
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addobject

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)

**Description**

Adds any object from the software's built‑in library to the current scene. When called without an argument, returns the complete list of all available objects and analysis groups in the object tree.

**Syntax**

| Code | Function |
| :--- | :--- |
| `a = addobject;` | Returns a cell array `a` containing the names of all objects and analysis groups available in the object library (the object tree). |
| `addobject('script_id');` | Adds the object identified by *script_id* from the library to the current scene. This form does not return any data. |

**See also**
[`addrect`](addrect.md)
