---
title: getdata
description: 介绍数据获取中 `getdata` 命令的用途、语法和示例。
keywords: getdata,Getting Data,数据获取
businessId: Script-Commands_getdata
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getdata

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
从选中对象获取数据。

**语法**
|代码|功能|
|:---|:---|
|`getdata`|列出可从选中对象获取的所有数据。|
|`getdata('object_name', 'data_name');`|从名为 *'object_name'* 的对象获取名为 *'data_name'* 的数据。|
|`getdata(ID,'data_name');`|从 ID 为 *ID* 的对象获取名为 *'data_name'* 的数据。|
|`getdata('object_name', 'dtset_name', 'data_name');`|从名为 *'object_name'* 的对象中，获取名为 *'dtset_name'* 的数据集里的 *'data_name'* 数据。|
|`getdata(ID,'dtset_name', 'data_name');`|从 ID 为 *ID* 的对象中，获取名为 *'dtset_name'* 的数据集里的 *'data_name'* 数据。|

**示例**
从 FDTD 中名为 'Index Monitor' 的折射率监视器获取 index 数据集中的 index_x 数据。
```msf
getdata('FDTD::Index Monitor', 'index', 'index_x');
```

**另见**
[`get`](get-zh.md), [`select`](../setting-objects/select-zh.md), [`dataset`](../Basic_Syntax/script-variables/script-variables-overview-zh.md#dataset)
