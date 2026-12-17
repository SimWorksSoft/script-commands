---
title: addparameter
description: Adds the specific parameters to the defined dataset.
keywords: addparameter,Script Variables,变量和常量
businessId: Script-Commands_addparameter
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# addparameter

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Adds the specific parameters to the defined dataset.

**Syntax**
|Code| Function|
|:---|:---|
|`R.addparameter('p_name', p);`|Adds the parameter named *'p_name'*  to dataset *R*, whose value is *p*.|
|`R.addparameter('p1_name', p1, 'p2_name', p2, ...);`|Adds interdependent parameters *p1_name*, *p2_name*, ... to the dataset *R*. |

**Example**
```msf
x = 3;
y = 4;
p1 = 1;
p2 = 2;
dataset = matrixdataset('test_dataset');
dataset.addparameter('x', 1:x);
dataset.addparameter('y', 1:y);
dataset.addparameter('p1', p1, 'p2', p2);
```
**See also**
[`dataset`](script-variables-overview.md#dataset), [`matrixdataset`](matrixdataset.md), [`unstructureddataset`](unstructureddataset.md), [`addattribute`](addattribute.md)
