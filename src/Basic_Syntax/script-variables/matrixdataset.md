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

1. Create a matrix dataset named `'epsr'` and add parameters and an attribute.

```msf
x = 1:3;
y = 1:4;
z = 1:5;
epsr = rand(3, 4, 5);

dataset = matrixdataset('epsr');
dataset.addparameter('x', x);
dataset.addparameter('y', y);
dataset.addparameter('z', z);
dataset.addattribute('epsr', epsr);
```

2. Get raw data with `getdata` and create a matrix dataset.

```msf
m = "FDTD::monitor"; # monitor name
lambda = getdata(m, "T", "lambda");
T_data = getdata(m, "T", "T");

T = matrixdataset('T');
T.addparameter("lambda", lambda, "f", c./lambda);
T.addattribute("T", T_data);
```

3. Access data in the created dataset.

```msf
params = T.getparameter();             # list all parameter names
attrs = T.getattribute();              # list all attribute names

lambda_val = T.getparameter("lambda"); # get parameter using getparameter
T_val = T.getattribute("T");           # get attribute using getattribute

f_val = T.f;                           # get parameter using dot operator
T_val2 = T.T;                          # get attribute using dot operator
```

**See also**
[`dataset`](script-variables-overview.md#dataset), [`rectilineardataset`](rectilineardataset.md), [`unstructureddataset`](unstructureddataset.md), [`addparameter`](addparameter.md), [`addattribute`](addattribute.md), [`getdata`](../../getting-data/getdata.md), [`getparameter`](../../getting-data/getparameter.md), [`getattribute`](../../getting-data/getattribute.md)
