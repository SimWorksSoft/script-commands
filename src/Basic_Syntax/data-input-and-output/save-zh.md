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
**Description**

Saves the current project. This command is consistent with `saveproject`.

**Syntax**

| Code | Function |
| :--- | :--- |
| `save;` | Saves the current project to the default project file. |
| `save('project_name');` | Saves the current project to the specified *'project_name'* location. |

**See also**
[`saveproject`](saveproject-zh.md)
