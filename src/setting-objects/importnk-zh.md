---
title: importnk
description: 介绍对象设置中 `importnk` 命令的用途、语法和示例。
keywords: importnk,Setting Objects,对象设置
businessId: Script-Commands_importnk
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# importnk

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

从指定文件路径的 `.txt` 文件中导入折射率数据到当前选中的 (n,k) 材料结构中。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `importnk('file_path', 'file_units', x0, y0, z0, reverse_index);` | 从指定文件导入折射率数据。`file_path`：必需，数据文件路径。`file_units`：可选，导入数据的单位，有效字符串为 `m`、`cm`、`mm`、`um`、`nm`、`pm`、`fm`。`x0`/`y0`/`z0`：可选，设置数据原点在全局坐标系中的位置。`reverse_index`：可选，设为 `1` 以启用 _Import as Mkji instead of Mijk_，即反转数据读取顺序。 |

**另见**
[`importnk2`](importnk2-zh.md)
