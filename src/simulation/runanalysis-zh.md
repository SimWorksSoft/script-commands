---
title: runanalysis
description: 介绍仿真中 `runanalysis` 命令的用途、语法和示例。
keywords: runanalysis,Simulation,仿真
businessId: Script-Commands_runanalysis
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# runanalysis

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**Description**
Runs the analysis script in the analysis group.

**Syntax**
|Code|Function|
|:---|:---|
|`runanalysis;`|Runs the  analysis scripts in all analysis groups.|
|`runanalysis('analysis_group');`|Runs the analysis script in the analysis group named *'analysis_group'* . |

**Example**
Runs the analysis script in the analysis group  named 'Analysis_Group_Test_1' in FDTD.
```msf
runanalysis('FDTD::Analysis_Group_Test_1');

```
**See also**
[`run`](run-zh.md)
