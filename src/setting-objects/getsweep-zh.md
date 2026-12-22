---
title: getsweep
description: 介绍对象设置中 `getsweep` 命令的用途、语法和示例。
keywords: getsweep,Setting Objects,对象设置
businessId: Script-Commands_getsweep
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# getsweep

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
从参数扫描、优化或 S 矩阵扫描中获取属性。

**语法**
|代码|功能|
|:---|:---|
|`getsweep('name')`|列出 'name' 的可读属性。|
|`out = getsweep('name', 'property_name');`|返回一个顶层属性。|
|`out = getsweep('name', 'parameter_or_result_name');`|返回该行的结构体，包括 Name、Parameters 和 Type。|
|`out = getsweep('name', 'parameter_or_result_name', 'field');`|返回该行的某一个字段。|

**示例**
```msf
getsweep('width_sweep');
n = getsweep('width_sweep', 'number of points');
s = getsweep('width_sweep', 'width');            # struct of the parameter named 'width'
a = getsweep('width_sweep', 'width', 'Start');
```

**另见**
[`setsweep`](setsweep-zh.md), [`getsweepoptdata`](../getting-data/getsweepoptdata-zh.md)
