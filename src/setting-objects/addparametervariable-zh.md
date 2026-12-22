---
title: addparametervariable
description: 介绍对象设置中 `addparametervariable` 命令的用途、语法和示例。
keywords: addparametervariable,Setting Objects,对象设置
businessId: Script-Commands_addparametervariable
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addparametervariable

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)

**描述**
向所选的分析组中添加一个新的参数变量。

**语法**
|代码|功能|
|:---|:---|
|`addparametervariable('value_name', 'value_type', value_data);`|向所选分析组中添加一个名为 *'value_name'* 的新参数变量。*'value_type'* 可以为 'number'、'text'、'length'、'time'、'frequency'、'material' 或 'global variable'。|

**另见**
[`addsetupvariable`](addsetupvariable-zh.md), [`addresultvariable`](addresultvariable-zh.md)
