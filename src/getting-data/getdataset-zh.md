---
title: getdataset
description: 介绍数据获取中 `getdataset` 命令的用途、语法和示例。
keywords: getdataset,Getting Data,数据获取
businessId: Script-Commands_getdataset
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getdataset

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
以数据集（dataset）形式从光源、监视器或分析组中获取结果。

**语法**
|代码|功能|
|:---|:---|
|`getdataset('object_name', 'dataset_name')`|以数据集形式从名为 'object_name' 的光源、监视器或分析组中获取名为 'dataset_name' 的结果。|

**示例**
从 FDTD 中 Analysis Group 下名为 'new_FDFP' 的 FDFP 监视器获取电场数据集。

```msf
E_dtset = getdataset('FDTD::Analysis Group::new_FDFP', 'E');
```

**另见**
[`getdata`](getdata-zh.md)
