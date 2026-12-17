---
title: matrixdataset
description: Creates an empty dataset. Dataset is a data structure consisting of attributes and parameters. For details, see addparameter and addattribute.
keywords: matrixdataset,Script Variables,变量和常量
businessId: Script-Commands_matrixdataset
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# matrixdataset

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Creates an empty dataset. 
Dataset is a data structure consisting of attributes and parameters. For details, see `addparameter` and `addattribute`.

**Syntax**
|Code| Function|
|:---|:---|
|`matrixdataset;`|Creates an empty dataset without a name.|
|`matrixdataset('dts_name');`|Create a dataset named *'dts_name'*. |

**Example**
Create a dataset named 'epsr'.

```msf
dataset=matrixdataset('epsr');
```

**See also**
[`dataset`](script-variables-overview.md#dataset), [`rectilineardataset`](rectilineardataset.md), [`unstructureddataset`](unstructureddataset.md), [`addparameter`](addparameter.md), [`addattribute`](addattribute.md)
