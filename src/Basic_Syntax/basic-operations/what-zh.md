---
title: what
description: 介绍基本操作中 `what` 命令的用途、语法和示例。
keywords: what,Basic Operations,基本操作
businessId: Script-Commands_what
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# what

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
显示工作区中当前有效的函数。

**语法**
|代码|功能|
|:---|:---|
|`what($$)`|显示全局工作区中的函数名称。|
|`what(STRUCT)`|显示结构体中包含的函数。`what` 返回结构体中所有函数名称组成的字符串矩阵。如果参数为 `$$`（最常见用法），则返回全局工作区中的函数名称。|

**另见**  
[`who`](who-zh.md)
