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
**描述**
获取指定物理量相对于国际单位制（SI）的比例系数。

**语法**
|代码|功能|
|:---|:---|
|`getunits('physical_quantity');`|获取软件中所用单位与国际单位制（SI）的比值。*'physical_quantity'* 可以是 *'length'*、*'time'* 或 *'frequency'*。|

**示例**

```msf
length_scale = getunits('length')

```

结果（length_scale 的值）：
```msf
length_scale =
         1e-06
```

**另见**
[`get`](get-zh.md)
