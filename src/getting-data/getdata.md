---
title: getdata
description: Gets data from the selected object.
keywords: getdata,Getting Data,数据获取
businessId: Script-Commands_getdata
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getdata

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Gets data from the selected object.

**Syntax**
|Code	|Function|
|:---|:---|
|`getdata`|Lists all the data that can be gained from the selected object.|
`getdata('object_name', 'data_name'); `|Gets the data named *'data_name'* from the object called *'object_name'* . |
|`getdata(ID,'data_name');`|Gets the data named *'data_name'* from the object whose ID is *ID* . |
|`getdata('object_name', 'dtset_name', 'data_name');`|Gets the data named *'data_name'* in the dataset called *'dtset_name'* of the object called *'object_name'* . |
|`getdata(ID,'dtset_name', 'data_name');`|Gets the data named *'data_name'* in the dataset called *'dtset_name'* of the object whose ID is *ID* . |

**Example**
Get index_x data in the index dataset from the index monitor named 'Index Monitor' in FDTD.
```msf
getdata('FDTD::Index Monitor', 'index', 'index_x');
```

**See also**
[`get`](get.md), [`select`](../setting-objects/select.md), [`dataset`](../Basic_Syntax/script-variables/script-variables-overview.md#dataset)
