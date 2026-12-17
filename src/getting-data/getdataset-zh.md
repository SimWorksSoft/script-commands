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

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**Description**
Gets the result from the sources, monitors, or analysis-groups in the form of dataset.

**Syntax**
|Code|Function|
|:---|:---|
|`getdataset('object_name', 'dataset_name')` |Gets the result named 'dataset_name' from the sources, monitors, or analysis-groups named 'object_name' in the form of dataset.|

**Example**
Gets the electric field dataset from the FDFP Monitor named 'new_FPFP' of the Analysis Group in FDTD.

```msf
E_dtset = getdataset('FDTD::Analysis Group::new_FDFP', 'E');
```

**See also**
[`getdata`](getdata-zh.md)
