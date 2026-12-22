---
title: removesweepparameter
description: 介绍对象设置中 `removesweepparameter` 命令的用途、语法和示例。
keywords: removesweepparameter,Setting Objects,对象设置
businessId: Script-Commands_removesweepparameter
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# removesweepparameter

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
从参数扫描、优化或 S 矩阵扫描项中移除一个参数。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `removesweepparameter('name', 'parameter_name');` | 按参数名称移除对应的行。 |
| `removesweepparameter('name', index);` | 移除第 `index` 行（从 1 开始计数），对于 S 矩阵扫描即对应的 S-Matrix ID。 |

**示例**
```msf
removesweepparameter('width_sweep', 'width');
removesweepparameter('optimization', 1);
removesweepparameter('s-matrix sweep', 2);
```

**另见**
[`addsweepparameter`](addsweepparameter-zh.md), [`removesweepresult`](removesweepresult-zh.md), [`removeallportmodes`](removeallportmodes-zh.md)
