---
title: addsetupvariable
description: 介绍对象设置中 `addsetupvariable` 命令的用途、语法和示例。
keywords: addsetupvariable,Setting Objects,对象设置
businessId: Script-Commands_addsetupvariable
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsetupvariable

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
向所选结构组或分析组添加一个新的设置变量。
对于分析组，仅支持 FDTD 和 FDFD。

**语法**
|代码|功能|
|:---|:---|
|`addsetupvariable('value_name', 'value_type', value_data);`|向所选结构组或分析组添加一个名为 *'value_name'* 的新设置变量。*'value_type'* 可为 'number'、'text'、'length'、'time'、'frequency'、'material' 或 'global variable'。|

**示例**
向所选分析组添加一个名为 'new_stvar' 的数值型设置变量。
```msf
select('FDTD::Analysis Group');
addsetupvariable('new_stvar','Number',2.776);
```

**另见**
[`addgroup`](addgroup-zh.md), [`addstructuregroup`](addstructuregroup-zh.md), [`addanalysisgroup`](addanalysisgroup-zh.md)
