---
title: addtfsf
description: 介绍对象设置中 `addtfsf` 命令的用途、语法和示例。
keywords: addtfsf,Setting Objects,对象设置
businessId: Script-Commands_addtfsf
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addtfsf

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**描述**
向仿真环境中添加一个全场散射场（TFSF）光源。

**语法**
|代码|功能|
|:---|:---|
|`addtfsf;`|向仿真环境中添加一个全场散射场（TFSF）光源。|
|`addtfsf(x_pos, y_pos, z_pos);`|向仿真环境中添加一个中心位置为 *x_pos*、*y_pos*、*z_pos*（单位：m）的全场散射场（TFSF）光源。|

**另见**
[`adddipole`](adddipole-zh.md), [`addplane`](addplane-zh.md), [`addmodesource`](addmodesource-zh.md), [`addgaussiansource`](addgaussiansource-zh.md)
