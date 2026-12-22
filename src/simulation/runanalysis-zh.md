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

**描述**

运行分析组中的分析脚本。

**语法**

|代码|功能|
|:---|:---|
|`runanalysis;`|运行所有分析组中的分析脚本。|
|`runanalysis('analysis_group');`|运行名为 *'analysis_group'* 的分析组中的分析脚本。|

**示例**

运行 FDTD 中名为 `'Analysis_Group_Test_1'` 的分析组中的分析脚本。
```msf
runanalysis('FDTD::Analysis_Group_Test_1');

```

**另见**

[`run`](run-zh.md)
