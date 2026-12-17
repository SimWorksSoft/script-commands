---
title: setparameterunit
description: Sets the unit type to the defined parameter which means that variable is physically meaningful in the 'SI' system. The setting is 'number' by default....
keywords: setparameterunit,Script Variables,变量和常量
businessId: Script-Commands_setparameterunit
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# setparameterunit

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the unit type to the defined parameter which means that variable is physically meaningful in the 'SI' system. The setting is "number" by default.
*unit_type* includes: *'number'*, *'length'*, *'time'*, *'frequency'*.

**Syntax**
|Code| Description|
|:---|:---|
|`R.setparameterunit('p_name', 'unit_type')`|Sets the unit type to the parameter named *'p_name'*.|

**Example**
```msf
x = 3;
y = 4;
dataset = matrixdataset('test_dataset');
dataset.addparameter('x', 1:x);
dataset.addparameter('y', 1:y);
dataset.setparameterunit('x', 'length');
dataset.setparameterunit('y', 'length');
dataset.addattribute('attr', rand(x,y));
```
