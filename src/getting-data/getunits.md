---
title: getunits
description: Gets scale of the designated physical quantity to SI.
keywords: getunits,Getting Data,数据获取
businessId: Script-Commands_getunits
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getunits

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK)
**Description**
Gets scale of the designated physical quantity to SI.

**Syntax**
|Code|	Function|
|:---|:---|
|`getunits('physical_quantity');`|Gets the ratio of units used in the software to SI. The *'physical_quantity'* can be  *'length'* , *'time'* , or *'frequency'* . |

**Example**

```msf
length_scale = getunits('length')

```

Result(the value of length_scale):
```msf
length_scale =
         1e-06
```

**See also**
[`get`](get.md)
