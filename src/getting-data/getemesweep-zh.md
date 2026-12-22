---
title: getemesweep
description: 介绍数据获取中 `getemesweep` 命令的用途、语法和示例。
keywords: getemesweep,Getting Data,数据获取
businessId: Script-Commands_getemesweep
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getemesweep

[`EME`](https://simworks.net/solver/EME)
**描述**

在运行 emesweep 任务后获取扫描结果数据（例如 S 参数）。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `getemesweep('dataset_name');` | 返回最近一次 emesweep 执行中名为 'dataset_name' 的数据集。 |

**示例**

```msf
S = getemesweep('S');
S_lambda = getemesweep('S_wavelength_sweep');
```

**另见**
[`emesweep`](../simulation/emesweep-zh.md), [`get`](get-zh.md)
