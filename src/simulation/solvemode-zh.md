---
title: solvemode
description: 介绍仿真中 `solvemode` 命令的用途、语法和示例。
keywords: solvemode,Simulation,仿真
businessId: Script-Commands_solvemode
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# solvemode

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE)

**描述**

使用所选的模式光源、端口、FDE 求解器或已启用模式展开选项的 FDFP 监视器求解模式。

**语法**

|代码|功能|
|:---|:---|
|`solvemode;`|使用所选的模式光源、端口、FDE 求解器或已启用模式展开选项的 FDFP 监视器求解模式。|
|`solvemode('object_name');`|使用名为 *'object_name'* 的模式光源、端口或 FDFP 监视器求解模式。|
|`solvemode('parent_name::object_name');`|使用位于名为 *parent_name* 的组、分析组、端口组或求解器中名为 *'object_name'* 的模式光源、端口或 FDFP 监视器求解模式。|

**示例**

使用 FDTD 中名为 *'Mode Source'* 的模式光源求解模式。
```msf
solvemode('FDTD::Mode Source');

```

**另见**

[`run`](run-zh.md)
