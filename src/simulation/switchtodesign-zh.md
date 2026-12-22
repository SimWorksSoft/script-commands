---
title: switchtodesign
description: 介绍仿真中 `switchtodesign` 命令的用途、语法和示例。
keywords: switchtodesign,Simulation,仿真
businessId: Script-Commands_switchtodesign
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# switchtodesign

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

该命令将软件从运行布局（Run layout）切换回设计布局（Design layout）。

如果用户在偏好设置中启用了 **Clear simulation result when switch to design layout**（切换到设计布局时清除仿真结果）选项，切换时所有仿真结果将被自动删除。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `switchtodesign;` | 从运行布局切换回设计布局。 |

**另见**

[`switchtorun`](switchtorun-zh.md)
