---
title: addport (FDTD)
description: 介绍对象设置中 `addport (FDTD)` 命令的用途、语法和示例。
keywords: addport (FDTD),Setting Objects,对象设置
businessId: Script-Commands_addport-fdtd
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addport (FDTD)

[`FDTD`](https://simworks.net/solver/FDTD)
**描述**
向仿真环境中的端口组添加一个端口。如果尚不存在端口组，则会同时创建一个端口组。

**语法**
|代码|功能|
|:---|:---|
|`addport;`|向仿真环境中的端口组添加一个端口。如果尚不存在端口组，则会同时创建一个端口组。|
|`addport(x_pos, y_pos, z_pos);`|在仿真环境中添加一个中心位置为 *x_pos*、*y_pos*、*z_pos*（单位：m）的端口。|

**另见**
[`addportgroup`](addportgroup-zh.md), [`addmodeport`](addmodeport-zh.md), [`addemeport`](addemeport-zh.md)
