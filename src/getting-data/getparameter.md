---
title: getparameter
description: Can get a list of all parameters and the value of a specified parameter. Supports both matrixdataset and unstructureddataset.
keywords: getparameter,Getting Data,数据获取
businessId: Script-Commands_getparameter
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getparameter

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Can get a list of all parameters and the value of a specified parameter. Supports both matrixdataset and unstructureddataset.

**Syntax**

|Code	|Function|
|:---|:---|
|`getparameter(dataset)` or `dataset.getparameter()`| Get a list of all parameters. |
|`getparameter(dataset,'param')` or `dataset.getparameter('param')`|Get the value of the specified parameter. |

**Example**

```msf
x=3;
y=4;
z=5;

mds=matrixdataset('abc');
mds.addparameter('p1',1:x,'p1_friend',1:x);
mds.addparameter('p2',1:y);
mds.addparameter('p3',1:z,'p4',1:z);

getparameter(mds)

mds.getparameter()

mds.getparameter('p1')
```

**See also**
[`addparameter`](../Basic_Syntax/script-variables/addparameter.md), [`getattribute`](getattribute.md)
