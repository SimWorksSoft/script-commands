---
title: updateindexmonitor
description: 介绍对象设置中 `updateindexmonitor` 命令的用途、语法和示例。
keywords: updateindexmonitor,Setting Objects,对象设置
businessId: Script-Commands_updateindexmonitor
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# updateindexmonitor

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)

**描述**
更新折射率监视器的数据。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `updateindexmonitor('monitor_name')` | 更新折射率监视器的数据。`updateindexmonitor` 提供的数据与仿真运行返回的数据完全相同。`updateindexmonitor` 仅允许传入一个参数。 |

**示例**
更新两个折射率监视器的数据。

```msf
updateindexmonitor('FDTD::Index');  #monitor_name: Index
updateindexmonitor('FDTD::Analysis Group::Index_1');  # Monitor in Analysis Group
```
