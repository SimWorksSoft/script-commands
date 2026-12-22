---
title: addmonitor2dataset
description: 介绍对象设置中 `addmonitor2dataset` 命令的用途、语法和示例。
keywords: addmonitor2dataset,Setting Objects,对象设置
businessId: Script-Commands_addmonitor2dataset
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addmonitor2dataset

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)

**描述**
将指定监视器中的场数据 *E, H* 作为位置和波长的函数添加到数据集中。

**语法**
|代码|功能|
|:---|:---|
|`addmonitor2dataset('monitor_name')`|返回一个包含指定监视器中所有场数据的数据集。|

**示例**
将名为 'FDFP_Monitor' 的 FDFP 监视器中的场数据 *E, H* 添加到数据集中。
```msf
EM = addmonitor2dataset('FDTD::FDFP_Monitor')
```

结果：
```msf
EM =
E ,H vs x, y, z, lambda/f
```
