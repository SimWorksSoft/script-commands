---
title: removefromgroup
description: 介绍对象设置中 `removefromgroup` 命令的用途、语法和示例。
keywords: removefromgroup,Setting Objects,对象设置
businessId: Script-Commands_removefromgroup
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# removefromgroup

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
将选中的对象从组、结构组或分析组中移除。
对于分析组，仅支持 FDTD 和 FDFD。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `removefromgroup;` | 将选中的对象从组、结构组或分析组中移除。 |

**示例**
将名为 `'Rectangle_1'` 的矩形从名为 `'Group'` 的组中移除。
```msf
select('Group::Rectangle_1');
removefromgroup;
```

**另见**
[`addtogroup`](addtogroup-zh.md)
