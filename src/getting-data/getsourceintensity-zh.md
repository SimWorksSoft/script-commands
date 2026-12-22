---
title: getsourceintensity
description: 介绍数据获取中 `getsourceintensity` 命令的用途、语法和示例。
keywords: getsourceintensity,Getting Data,数据获取
businessId: Script-Commands_getsourceintensity
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsourceintensity

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**描述**
获取选中光源的光源强度。

**语法**
|代码|功能|
|:---|:---|
|`getsourceintensity(lambda);`|获取所有光源在向量 *lambda* 所指定波长（单位：m）点处的光源强度。|
|`getsourceintensity(lambda, 'source_name');`|获取名为 'source_name' 的光源在向量 *lambda* 所指定波长（单位：m）点处的光源强度。|

**示例**
获取选中平面光源的光源强度。

```msf
I = getsourceintensity([1.55e-6; 1.2e-6], 'FDTD::Plane Source');
```

**另见**
[`getsourcepower`](getsourcepower-zh.md), [`getsourcenorm`](getsourcenorm-zh.md)
