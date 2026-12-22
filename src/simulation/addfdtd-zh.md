---
title: addfdtd
description: 介绍仿真中 `addfdtd` 命令的用途、语法和示例。
keywords: addfdtd,Simulation,仿真
businessId: Script-Commands_addfdtd
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# addfdtd

[`FDTD`](https://simworks.net/solver/FDTD)

**描述**

在当前仿真工程中添加一个 FDTD 求解器。

**语法**

|代码|功能|
|:---|:---|
|`addfdtd;`|在当前仿真工程中添加一个 FDTD 求解器。|
|`addfdtd(x_pos, y_pos, z_pos);`|在当前仿真工程中添加一个 FDTD 求解器。*x_pos*、*y_pos*、*z_pos*（单位：m）为 FDTD 仿真区域的中心位置。|

**另见**

[`addfde`](addfde-zh.md), [`addfdfd`](addfdfd-zh.md)
