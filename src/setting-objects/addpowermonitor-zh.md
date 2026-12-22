---
title: addpowermonitor
description: 介绍对象设置中 `addpowermonitor` 命令的用途、语法和示例。
keywords: addpowermonitor,Setting Objects,对象设置
businessId: Script-Commands_addpowermonitor
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addpowermonitor

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**描述**
向仿真环境中添加一个频域场和功率监视器。

**语法**
|代码|功能|
|:---|:---|
|`addpowermonitor;`|向仿真环境中添加一个频域场和功率监视器。|
|`addpowermonitor(x_pos, y_pos, z_pos);`|向仿真环境中添加一个指定中心位置为 *x_pos*、*y_pos*、*z_pos*（单位：m）的频域场和功率监视器。|

**另见**
[`addfieldmonitor`](addfieldmonitor-zh.md), [`addtimemonitor`](addtimemonitor-zh.md), [`addindexmonitor`](addindexmonitor-zh.md)
