---
title: getrawdata
description: 介绍数据获取中 `getrawdata` 命令的用途、语法和示例。
keywords: getrawdata,Getting Data,数据获取
businessId: Script-Commands_getrawdata
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getrawdata

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)
**描述**
从指定对象获取原始数据。

**语法**
|代码|功能|
|:---|:---|
|`getrawdata`|列出可从选中对象获取的所有原始数据。|
|`getrawdata('obj_name', 'data_name');`|从名为 *'obj_name'* 的指定对象获取名为 *'data_name'* 的原始数据。|

**示例**
```msf
select('FDTD::FDFP Monitor');
getrawdata

```

结果：
```msf
val =
dx
dy
dz
f
lambda
simulation_dimension
simulation_type
spatial_type
x
y
z  
```
**另见**
[`getdata`](getdata-zh.md)
