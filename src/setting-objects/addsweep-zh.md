---
title: addsweep
description: 介绍对象设置中 `addsweep` 命令的用途、语法和示例。
keywords: addsweep,Setting Objects,对象设置
businessId: Script-Commands_addsweep
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addsweep

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
在“优化与扫描（Optimizations and Sweeps）”中作为一个顶层项添加参数扫描、优化或 S 矩阵扫描。
对于 S 矩阵扫描，仅支持 FDTD 和 EME。

**语法**
|代码|功能|
|:---|:---|
|`addsweep(type);`|在“优化与扫描”中作为一个顶层项添加参数扫描、优化或 S 矩阵扫描。如果未提供 type，默认使用类型 0 以添加参数扫描。|

上表中各参数的含义说明如下：
|名称|类型|默认值|说明|
|:---:|:---:|:---:|:---|
|type|number|0|`type = 0` 表示参数扫描，`type = 1` 表示优化，`type = 2 or 3` 表示 S 矩阵扫描。|

**示例**
```msf
addsweep;  # add a parameter sweep

addsweep(1);  # add an optimization

addsweep(2);  # add an S-matrix sweep
```

**另见**
[`insertsweep`](insertsweep-zh.md), [`deletesweep`](deletesweep-zh.md), [`setsweep`](setsweep-zh.md), [`runsweep`](../simulation/runsweep-zh.md)
