---
title: addimportnk
description: 介绍对象设置中 `addimportnk` 命令的用途、语法和示例。
keywords: addimportnk,Setting Objects,对象设置
businessId: Script-Commands_addimportnk
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addimportnk

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

向仿真中添加一个 (n,k) 材料导入结构。该结构支持通过脚本命令（例如 `get`、`set`）进行配置。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `addimportnk;` | 向仿真中添加一个具有默认属性的 (n,k) 材料导入结构。 |
| `addimportnk(x_pos, y_pos, z_pos);` | 向仿真中添加一个中心位于指定坐标 `(x_pos, y_pos, z_pos)`（单位：m）的 (n,k) 材料导入结构。 |

**另见**
[`addpoly`](addpoly-zh.md)
