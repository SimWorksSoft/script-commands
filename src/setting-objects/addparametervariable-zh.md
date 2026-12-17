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
**Description**
Adds a new parameter variable to the selected analysis group.

**Syntax**
|Code|Function|
|:---|:---|
|`addparametervariable('value_name', 'value_type', value_data);`|Adds a new parameter variable named *'value_name'* to the selected analysis group. The *'value_type'* can be 'number', 'text', 'length', 'time', 'frequency', 'material', and 'global variable'.|

**See also**
[`addsetupvariable`](addsetupvariable-zh.md), [`addresultvariable`](addresultvariable-zh.md)
