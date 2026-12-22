---
title: addanalysisgroup
description: 介绍对象设置中 `addanalysisgroup` 命令的用途、语法和示例。
keywords: addanalysisgroup,Setting Objects,对象设置
businessId: Script-Commands_addanalysisgroup
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addanalysisgroup

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)

**描述**
向仿真环境中添加一个分析组。

**语法**
|代码|功能|
|:---|:---|
|`addanalysisgroup;`|向仿真环境中添加一个分析组。|
|`addanalysisgroup(x_pos, y_pos, z_pos);`|向仿真环境中添加一个具有指定中心位置（同时也是局部坐标系原点）*x_pos*、*y_pos*、*z_pos*（单位：m）的分析组。|

**另见**
[`group`](setting-objects-overview-zh.md#group), [`addgroup`](addgroup-zh.md)
