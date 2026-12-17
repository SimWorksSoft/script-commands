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
**Description**
Gets normalized spectrum from the selected source.

**Syntax**
|Code	|Function|
|:---|:---|
|`getsourcenorm(lambda); `|Gets normalization spectrum at the wavelength (unit: m) points designated by the vector *lambda*. |
|`getsourcenorm(lambda, 'source_name');`|Gets normalization spectrum at the wavelength (unit: m) points designated by the vector *lambda* , using the source named 'source_name'. |

**Example**
Gets normalized spectrum using the plane source named 'Plane Source' in FDTD.

```msf
lambda = linspace(1.55, 1.65, 50);
source_norm = getsourcenorm(lambda.*1e-6, 'FDTD::Plane Source');

```
**See also**
[`getsourcepower`](getsourcepower-zh.md), [`getsourceintensity`](getsourceintensity-zh.md)
