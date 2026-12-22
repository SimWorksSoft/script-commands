---
title: shiftselectpartial
description: 介绍对象设置中 `shiftselectpartial` 命令的用途、语法和示例。
keywords: shiftselectpartial,Setting Objects,对象设置
businessId: Script-Commands_shiftselectpartial
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# shiftselectpartial

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**

执行部分（模糊）追加多选操作。将名称或类型模糊匹配指定条件的对象添加到当前选择中。  
支持按 `name` 或 `type` 进行模糊筛选，语法与 `select` 相同。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `shiftselectpartial;` | 根据默认条件执行部分选择。 |
| `shiftselectpartial('pattern');` | 追加选中名称模糊匹配 *'pattern'* 的对象。等效于 `shiftselectpartial('name','pattern')`。 |
| `shiftselectpartial('param1','param2');` | 参数规则与 `select` 相同（参见 `select` 文档）。 |

**注意** 仅可对同一组内的项目进行多选。

**另见**
[`select`](select-zh.md), [`shiftselect`](shiftselect-zh.md)
