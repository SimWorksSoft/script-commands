---
title: emesweep
description: 介绍仿真中 `emesweep` 命令的用途、语法和示例。
keywords: emesweep,Simulation,仿真
businessId: Script-Commands_emesweep
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# emesweep

[`EME`](https://simworks.net/solver/EME)

**描述**

当 EME 求解器进入分析模式后，可使用该命令执行扫描任务。支持以下三种模式：
- 传播扫描（Propagation sweep）：扫描单元组跨度的长度。
- 波长扫描（Wavelength sweep）：执行波长扫描。
- 模式收敛扫描（Mode convergence sweep）：扫描模式数量。
具体参数设置请参见 [EME 分析窗口](https://simworks.net/zh-CN/knowledge-base/eme-simulation-control-panel)。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `emesweep;` , `emesweep("propagation sweep");` | 运行传播扫描。 |
| `emesweep("wavelength sweep");` | 运行波长扫描。 |
| `emesweep("mode convergence sweep");` | 运行模式收敛扫描。 |

**另见**

[`emepropagate`](emepropagate-zh.md)
