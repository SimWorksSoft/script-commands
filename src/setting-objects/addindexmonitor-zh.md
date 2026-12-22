---
title: addindexmonitor
description: 介绍对象设置中 `addindexmonitor` 命令的用途、语法和示例。
keywords: addindexmonitor,Setting Objects,对象设置
businessId: Script-Commands_addindexmonitor
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addindexmonitor

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)

**描述**
向仿真环境中添加一个折射率监视器。

**语法**
|代码|功能|
|:---|:---|
|`addindexmonitor;`|向仿真环境中添加一个折射率监视器。|
|`addindexmonitor(x_pos, y_pos, z_pos);`|向仿真环境中添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的折射率监视器。|

**另见**
[`addpowermonitor`](addpowermonitor-zh.md), [`addfieldmonitor`](addfieldmonitor-zh.md), [`addtimemonitor`](addtimemonitor-zh.md)
