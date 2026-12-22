---
title: addfde
description: 介绍仿真中 `addfde` 命令的用途、语法和示例。
keywords: addfde,Simulation,仿真
businessId: Script-Commands_addfde
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# addfde

[`FDE`](https://simworks.net/solver/FDE)

**描述**

在当前仿真工程中添加一个 FDE 求解器。

**语法**

|代码|功能|
|:---|:---|
|`addfde;`|在当前仿真工程中添加一个 FDE 求解器。|
|`addfde(x_pos, y_pos, z_pos);`|在当前仿真工程中添加一个 FDE 求解器。*x_pos*、*y_pos*、*z_pos*（单位：m）为 FDE 仿真区域的中心位置。|

**另见**

[`addfdtd`](addfdtd-zh.md), [`addfdfd`](addfdfd-zh.md)
