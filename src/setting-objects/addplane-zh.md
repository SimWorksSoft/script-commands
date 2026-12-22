---
title: addplane
description: 介绍对象设置中 `addplane` 命令的用途、语法和示例。
keywords: addplane,Setting Objects,对象设置
businessId: Script-Commands_addplane
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addplane

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)

**描述**
向仿真环境中添加一个平面波光源。

**语法**
|代码|功能|
|:---|:---|
|`addplane;`|向仿真环境中添加一个平面波光源。|
|`addplane(x_pos, y_pos, z_pos);`|向仿真环境中添加一个具有中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的平面波光源。|

**另见**
[`adddipole`](adddipole-zh.md), [`addtfsf`](addtfsf-zh.md), [`addmodesource`](addmodesource-zh.md), [`addgaussiansource`](addgaussiansource-zh.md)
