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
**Description**
Gets source intensity from the selected source.

**Syntax**
|Code	|Function|
|:---|:---|
|`getsourceintensity(lambda);`|Gets source intensity at the wavelength (unit: m) points designated by the vector *lambda* from all sources.| 
|`getsourceintensity(lambda, 'source_name'); `|Gets source intensity from the source named 'source_name' at the wavelength (unit: m) points designated by the vector *lambda* .|

**Example**
Get source intensity from the selected plane source.

```msf
I = getsourceintensity([1.55e-6; 1.2e-6],'FDTD::Plane Source');
```

**See also**
[`getsourcepower`](getsourcepower-zh.md), [`getsourcenorm`](getsourcenorm-zh.md)
