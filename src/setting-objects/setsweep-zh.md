---
title: setsweep
description: 介绍对象设置中 `setsweep` 命令的用途、语法和示例。
keywords: setsweep,Setting Objects,对象设置
businessId: Script-Commands_setsweep
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setsweep

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
设置参数扫描、优化或 S 矩阵扫描项中的属性。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `setsweep('name')` | 列出 `'name'` 的可编辑属性。 |
| `setsweep('name', 'property_name', value);` | 设置参数扫描、优化或 S 矩阵扫描项中的属性。`'name'` 为分析项的绝对名称，`"property_name"` 为编辑窗口中显示的属性名称。 |

在 S 矩阵扫描中，如果定义方式为 *Auto define*，写入 `'S-Matrix ID'` 或 `'Mode label'` 等只读属性将会报错。

**示例**
```msf
addsweep(1);
setsweep('optimization', 'algorithm', 'Particle Swarm');
setsweep('optimization', 'type', 'Maximize');
setsweep('optimization', 'maximum generations', 10);
setsweep('optimization', 'generation size', 5);
setsweep('optimization', 'tolerance', 0);
setsweep('optimization', 'reset random generator', false);
```

**另见**
[`getsweep`](getsweep-zh.md), [`addsweep`](addsweep-zh.md), [`addsweepparameter`](addsweepparameter-zh.md), [`addsweepresult`](addsweepresult-zh.md)
