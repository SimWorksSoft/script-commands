---
title: insertsweep
description: 介绍对象设置中 `insertsweep` 命令的用途、语法和示例。
keywords: insertsweep,Setting Objects,对象设置
businessId: Script-Commands_insertsweep
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# insertsweep

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
在现有分析项的父级插入一个扫描项，现有项将成为新插入扫描项的子项。
外层项可以是参数扫描（parameter sweep）或 S 矩阵扫描（S-matrix sweep），优化（optimization）不能作为外层扫描项。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `insertsweep('name', type);` | 在 `'name'` 外层插入一个参数扫描。如果未提供 `type`，默认使用 `type = 0` 插入外层参数扫描。 |

上述表格中各参数的含义如下所示：
| 名称 | 类型 | 默认值 | 说明 |
| :---: | :---: | :---: | :--- |
| name | struct | - | `name` 为现有分析项的绝对名称。 |
| type | number | 0 | `type = 0` 表示外层参数扫描，`type = 2` 表示外层 S 矩阵扫描，其他值无效。 |

**示例**
```msf
addsweep(0);
setsweep('sweep', 'name', 'inner');
insertsweep('inner');               # outer parameter sweep
setsweep('sweep_1', 'name', 'outer');
```

**另见**
[`addsweep`](addsweep-zh.md), [`deletesweep`](deletesweep-zh.md), [`setsweep`](setsweep-zh.md)
