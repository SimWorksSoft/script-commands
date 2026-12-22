---
title: removesweepresult
description: 介绍对象设置中 `removesweepresult` 命令的用途、语法和示例。
keywords: removesweepresult,Setting Objects,对象设置
businessId: Script-Commands_removesweepresult
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# removesweepresult

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
从参数扫描中移除一个结果，或从优化项中移除一个评价函数（figure-of-merit）行。该命令对 S 矩阵扫描无效。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `removesweepresult('name', 'result_name');` | 从参数扫描中移除一个结果，或从优化项中移除一个评价函数行。 |

**示例**
```msf
removesweepresult('width_sweep', 'T');
```

**另见**
[`addsweepresult`](addsweepresult-zh.md), [`removesweepparameter`](removesweepparameter-zh.md)
