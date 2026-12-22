---
title: getmagnetic
description: 介绍数据获取中 `getmagnetic` 命令的用途、语法和示例。
keywords: getmagnetic,Getting Data,数据获取
businessId: Script-Commands_getmagnetic
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getmagnetic

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`EME`](https://simworks.net/solver/EME)
**描述**
获取指定监视器的磁场振幅平方。

**语法**
|代码|功能|
|:---|:---|
|`getmagnetic('monitor_name');`|获取名为 *'monitor_name'* 的监视器的磁场振幅平方。|

**示例**
获取 FDTD 中名为 'Global Field' 的 FDFP 监视器的磁场振幅平方。

```msf
H_mag = getmagnetic('FDTD::Global Field');
```

**另见**
[`getelectric`](getelectric-zh.md)
