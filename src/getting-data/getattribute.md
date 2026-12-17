---
title: getattribute
description: Can get a list of all attributes and the value of a specified attribute. Supports both matrixdataset and unstructureddataset.
keywords: getattribute,Getting Data,数据获取
businessId: Script-Commands_getattribute
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getattribute

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Can get a list of all attributes and the value of a specified attribute. Supports both matrixdataset and unstructureddataset.

**Syntax**

|Code	|Function|
|:---|:---|
|`getattribute(dataset)` or `dataset.getattribute()`| Get a list of all attributes. |
|`getattribute(dataset,'attr')` or `dataset.getattribute('attr')`|Get the value of the specified attribute. |

**Example**
```msf
x = [-1;1;1;-1];
y = [-1;-1;1;1];
z = [0;0;0;0];
# point A; B; C; D;
C = [1,2,4;
    2,3,4];
# C is the connectivity matrix, each row contains three indices corresponding to the three vertices of a triangular face

Result=[1;2;3;4];
Result2 = [4;3;2;1];
uds = unstructureddataset('name',x,y,z,C);
uds.addparameter("f",1);
uds.addattribute("Result",Result);
uds.addattribute("Result2",Result2);

getattribute(uds)

uds.getattribute()

uds.getattribute('Result')
```

**See also**
[`addattribute`](../Basic_Syntax/script-variables/addattribute.md), [`getparameter`](getparameter.md)
