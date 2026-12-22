---
title: select
description: 介绍对象设置中 `select` 命令的用途、语法和示例。
keywords: select,Setting Objects,对象设置
businessId: Script-Commands_select
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# select

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
选中目标对象。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `select('object_name');` | 选中名为 *'object_name'* 的目标对象。 |
| `select('param1','param2');` | *param1* 的有效值仅限于两个选项：*name* 或 *type*。省略 *param1* 时默认为 *name*。`*param1* = *type*` 用于按对象类型在一次选择中操作多个对象。*param2* 的取值取决于 *param1*，具体如下： |

- 若 *param1* 设为 *name*，*param2* 可以为：
    - `object_name`（例如目标对象的直接名称）
    - `solver_name::object_name`（例如将求解器名称与对象名称用 `::` 连接）
    - `group_name::object_name`（例如将组名称与对象名称用 `::` 连接）
- 若 *param1* 设为 *type*，*param2* 可以为：
    - `object_type`（例如目标对象的直接类型）
    - `solver_type::object_type`（例如将求解器类型与对象类型用 `::` 连接）
    - `group_type::object_name`（例如将组类型与对象名称用 `::` 连接）

**示例 1**
选中 FDTD 求解器中名为 *'Index_Monitor'* 的目标对象。
```msf
# add FDTD and index monitor 
addfdtd;

addindexmonitor;
set('name', 'Index_Monitor');

select('FDTD::Index_Monitor');

```

**示例 2**
创建两个对象并将它们放入一个组中。
```msf
deleteall;
addfdtd;      #name: FDTD, type: FDTD
adddipole;    #name: Dipole, type: Dipole
adddipole;    #name: Dipole_1, type: Dipole

select('type','FDTD::Dipole');
addtogroup('Dipole_Group');   #two dipoles will be moved in one selection.
```

**另见**
[`selectall`](selectall-zh.md), [`selectpartial`](selectpartial-zh.md)
