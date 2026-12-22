---
title: havedata
description: 介绍数据获取中 `havedata` 命令的用途、语法和示例。
keywords: havedata,Getting Data,数据获取
businessId: Script-Commands_havedata
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# havedata

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
查询选中对象（包括求解器、光源、监视器和分析组）是否包含所需数据。

**语法**
|代码|功能|
|:---|:---|
|`havedata`|列出选中对象包含的所有数据集。|
|`havedata('object_name', 'data_name');`|如果名为 *'object_name'* 的对象包含名为 'data_name' 的数据，则返回 1。|

**示例**
在 FDTD 中选中 FDFP 监视器，然后运行以下代码。

```msf
havedata()
```

结果：
```msf
val =
E (vector: Ex, Ey, Ez )  
H (vector: Hx, Hy, Hz )  
P (vector: Px, Py, Pz )  
power                  
T
```
**另见**
[`havesweepoptdata`](havesweepoptdata-zh.md)
