---
title: addfdcharge
description: 介绍仿真中 `addfdcharge` 命令的用途、语法和示例。
keywords: addfdcharge,Simulation,仿真
businessId: Script-Commands_addfdcharge
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# addfdcharge

[`FDCharge`](https://simworks.net/solver/FDCharge)

**描述**

在当前仿真工程中添加一个有限差分载流子输运（FDCharge）求解器。

**语法**

|代码|功能|
|:---|:---|
|`addfdcharge;`|在当前仿真工程中添加一个 FDCharge 求解器。|
|`addfdcharge(x_pos, y_pos, z_pos);`|在当前仿真工程中添加一个 FDCharge 求解器。*x_pos*、*y_pos*、*z_pos*（单位：m）为 FDCharge 仿真区域的中心位置。|

**另见**

[`addfdtd`](addfdtd-zh.md), [`addfde`](addfde-zh.md)
