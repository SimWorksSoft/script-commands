---
title: getunits
description: 介绍数据获取中 `getunits` 命令的用途、语法和示例。
keywords: getunits,Getting Data,数据获取
businessId: Script-Commands_getunits
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getunits

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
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
[`get`](get-zh.md)
