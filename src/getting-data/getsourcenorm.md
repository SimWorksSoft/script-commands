---
title: getsourcenorm
description: Gets normalized spectrum from the selected source.
keywords: getsourcenorm,Getting Data,数据获取
businessId: Script-Commands_getsourcenorm
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsourcenorm

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD)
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
[`getsourcepower`](getsourcepower.md), [`getsourceintensity`](getsourceintensity.md)
