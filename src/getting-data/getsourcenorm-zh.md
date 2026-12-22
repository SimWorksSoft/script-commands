---
title: getsourcenorm
description: 介绍数据获取中 `getsourcenorm` 命令的用途、语法和示例。
keywords: getsourcenorm,Getting Data,数据获取
businessId: Script-Commands_getsourcenorm
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsourcenorm

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**描述**
获取选中光源的归一化光谱。

**语法**
|代码|功能|
|:---|:---|
|`getsourcenorm(lambda);`|获取向量 *lambda* 所指定波长（单位：m）点处的归一化光谱。|
|`getsourcenorm(lambda, 'source_name');`|使用名为 'source_name' 的光源，获取向量 *lambda* 所指定波长（单位：m）点处的归一化光谱。|

**示例**
使用 FDTD 中名为 'Plane Source' 的平面光源获取归一化光谱。

```msf
lambda = linspace(1.55, 1.65, 50);
source_norm = getsourcenorm(lambda.*1e-6, 'FDTD::Plane Source');

```
**另见**
[`getsourcepower`](getsourcepower-zh.md), [`getsourceintensity`](getsourceintensity-zh.md)
