---
title: addsetupvariable
description: Adds a new setup variable to the selected structure group or analysis group. For analysis groups, only FDTD and FDFD are supported.
keywords: addsetupvariable,Setting Objects,对象设置
businessId: Script-Commands_addsetupvariable
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsetupvariable

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA)
**Description**
Adds a new setup variable to the selected structure group or analysis group.
For analysis groups, only FDTD and FDFD are supported.

**Syntax**
|Code|Function|
|:---|:---|
|`addsetupvariable('value_name', 'value_type', value_data);`|Adds a new setup variable named *'value_name'* to the selected structure group or analysis group. The *'value_type'* can be 'number', 'text', 'length', 'time', 'frequency', 'material', and 'global variable'.|

**Example**
Add a number setup variable named 'new_stvar' to the selected analysis group. 
```msf
select('FDTD::Analysis Group');
addsetupvariable('new_stvar','Number',2.776);
```

**See also**
[`addgroup`](addgroup.md), [`addstructuregroup`](addstructuregroup.md), [`addanalysisgroup`](addanalysisgroup.md)
