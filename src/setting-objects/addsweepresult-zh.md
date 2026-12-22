---
title: addsweepresult
description: 介绍对象设置中 `addsweepresult` 命令的用途、语法和示例。
keywords: addsweepresult,Setting Objects,对象设置
businessId: Script-Commands_addsweepresult
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsweepresult

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
向参数扫描添加一个结果，或向优化添加一个品质因数（figure-of-merit）行。此命令对 S 矩阵扫描无效。

**语法**
|代码|功能|
|:---|:---|
|`addsweepresult('name', 'result_path');`|字符串形式：使用默认运算操作。|
|`addsweepresult('name', result);`|结构体形式：各字段参见结果结构体说明。|

**示例 1**
```msf
# parameter sweep
res = struct;
res.Name = 'T';
res.Result = 'Objects::Monitor::T';
res.['Vector operation'] = 'None';
addsweepresult('width_sweep', res);
```

**示例 2**
```msf
# optimization
fom = struct;
fom.Optimize = true;
fom.Name = 'T';
fom.Result = 'Objects::Monitor::T';
fom.['Scalar operation'] = 'Abs';
fom.['Vector operation'] = 'None';
addsweepresult('optimization', fom);
```

**另见**
[`removesweepresult`](removesweepresult-zh.md), [`setsweep`](setsweep-zh.md), [`getsweepoptdata`](../getting-data/getsweepoptdata-zh.md)
