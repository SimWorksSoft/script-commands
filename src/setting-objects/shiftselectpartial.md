---
title: shiftselectpartial
description: Performs a partial (fuzzy) additive multi‑selection. Adds objects that fuzzily match the specified name or type to the current selection. Supports fuzzy...
keywords: shiftselectpartial,Setting Objects,对象设置
businessId: Script-Commands_shiftselectpartial
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# shiftselectpartial

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)

**Description**

Performs a partial (fuzzy) additive multi‑selection. Adds objects that fuzzily match the specified name or type to the current selection.  
Supports fuzzy filtering by `name` or `type` with the same syntax as `select`.

**Syntax**

| Code | Function |
| :--- | :--- |
| `shiftselectpartial;` | Performs partial selection based on default criteria. |
| `shiftselectpartial('pattern');` | Adds objects whose name fuzzily matches *'pattern'*. Equivalent to `shiftselectpartial('name','pattern')`. |
| `shiftselectpartial('param1','param2');` | Parameters follow the same rules as in `select` (see `select` documentation). |

**Note** Can only multi‑select items within the same group.

**See also**
[`select`](select.md), [`shiftselect`](shiftselect.md)
