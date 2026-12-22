---
title: shiftselect
description: 介绍对象设置中 `shiftselect` 命令的用途、语法和示例。
keywords: shiftselect,Setting Objects,对象设置
businessId: Script-Commands_shiftselect
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# shiftselect

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**

执行对象的追加多选操作。在不取消现有选中对象的前提下，将更多对象添加到当前选择中。  
支持按 `name` 或 `type` 筛选，语法与 `select` 相同。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `shiftselect;` | 根据默认规则扩展选择。 |
| `shiftselect('object_name');` | 追加选中名为 *'object_name'* 的对象。等效于 `shiftselect('name','object_name')`。 |
| `shiftselect('param1','param2');` | 参数规则与 `select` 相同（参见 `select` 文档）。 |

**注意** 仅可对同一组内的项目进行多选。

**另见**
[`select`](select-zh.md), [`shiftselectpartial`](shiftselectpartial-zh.md)
