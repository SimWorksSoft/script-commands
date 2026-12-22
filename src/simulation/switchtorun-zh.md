---
title: switchtorun
description: 介绍仿真中 `switchtorun` 命令的用途、语法和示例。
keywords: switchtorun,Simulation,仿真
businessId: Script-Commands_switchtorun
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# switchtorun

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**

执行该命令会将界面从设计布局（Design layout）切换到运行布局（Run layout）。

在运行布局中，所有修改模型对象的命令（例如 `set`、`add`、`setnamed`、`delete` 和 `disable`）均会被禁用。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `switchtorun;` | 从设计布局切换到运行布局。 |

**另见**

[`switchtodesign`](switchtodesign-zh.md)
