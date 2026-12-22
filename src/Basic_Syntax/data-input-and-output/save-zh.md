---
title: save
description: 介绍数据的导入和导出中 `save` 命令的用途、语法和示例。
keywords: save,Data Input and Output,数据的导入和导出
businessId: Script-Commands_save
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# save

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**

保存当前工程。该命令与 `saveproject` 一致。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `save;` | 将当前工程保存到默认工程文件中。 |
| `save('project_name');` | 将当前工程保存到指定的 *'project_name'* 位置。 |

**另见**
[`saveproject`](saveproject-zh.md)
