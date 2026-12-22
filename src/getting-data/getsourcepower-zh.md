---
title: getsourcepower
description: 介绍数据获取中 `getsourcepower` 命令的用途、语法和示例。
keywords: getsourcepower,Getting Data,数据获取
businessId: Script-Commands_getsourcepower
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsourcepower

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**描述**
获取指定光源的光源功率。

**语法**
|代码|功能|
|:---|:---|
|`getsourcepower(lambda);`|获取所有光源在向量 *lambda* 所指定波长（单位：m）点处用于归一化透射率计算的光源功率。|
|`getsourcepower(lambda, 'source_name')`|获取名为 'source_name' 的光源在向量 *lambda* 所指定波长（单位：m）点处用于归一化透射率计算的光源功率。|

**示例**
获取选中偶极子光源的光源功率。

```msf
p = getsourcepower([1.55e-6; 1.2e-6], 'FDTD::Dipole Source');

```
**另见**
[`getsourceintensity`](getsourceintensity-zh.md), [`getsourcenorm`](getsourcenorm-zh.md)
