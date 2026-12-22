---
title: addrcwa
description: 介绍仿真中 `addrcwa` 命令的用途、语法和示例。
keywords: addrcwa,Simulation,仿真
businessId: Script-Commands_addrcwa
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# addrcwa

[`RCWA`](https://simworks.net/solver/RCWA)

**描述**

在当前仿真工程中添加一个 RCWA 求解器。

**语法**

|代码|功能|
|:---|:---|
|`addrcwa;`|在当前仿真工程中添加一个 RCWA 求解器。|
|`addrcwa(x_pos, y_pos, z_pos);`|在当前仿真工程中添加一个 RCWA 求解器。*x_pos*、*y_pos*、*z_pos*（单位：m）为 RCWA 仿真区域的中心位置。|

**另见**

[`addfdtd`](addfdtd-zh.md), [`addfde`](addfde-zh.md)
