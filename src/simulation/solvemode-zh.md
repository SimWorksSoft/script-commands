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
**Description**
Solves modes using the selected mode source, port, FDE solver or FDFP monitor whose mode expansion option has been enabled.

**Syntax**
|Code|Function|
|:---|:---|
|`solvemode;`|Solves modes using the selected mode source, port, FDE solver or FDFP monitor whose mode expansion option has been enabled. |
|`solvemode('object_name');`|Solves modes using the mode source, port, or FDFP monitor named *'object_name'*. |
|`solvemode('parent_name::object_name');`|Solves modes using the mode source, port, FDFP monitor named *'object_name'* in group, analysis group, port group or solver named *parent_name*. |

**Example**
Solve modes using mode source named *'Mode Source'* in FDTD.
```msf
solvemode('FDTD::Mode Source');

```
**See also**
[`run`](run-zh.md)
