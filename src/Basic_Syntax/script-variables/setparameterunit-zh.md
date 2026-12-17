---
title: setparameterunit
description: 介绍变量和常量中 `setparameterunit` 命令的用途、语法和示例。
keywords: setparameterunit,Script Variables,变量和常量
businessId: Script-Commands_setparameterunit
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# setparameterunit

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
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
