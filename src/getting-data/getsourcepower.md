---
title: getsourcepower
description: Gets source power from the designated source.
keywords: getsourcepower,Getting Data,数据获取
businessId: Script-Commands_getsourcepower
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getsourcepower

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD)
**Description**
Gets source power from the designated source.

**Syntax**
|Code|Function|
|:---|:---|
|`getsourcepower(lambda);`| Gets the source power used to normalize transmission calculations at the wavelength (unit: m) points designated by the vector *lambda* from all sources. |
|`getsourcepower(lambda, 'source_name') `|Gets the source power from the source named 'source_name' used to normalize transmission calculations at the wavelength (unit: m) points designated by the vector *lambda* .|

**Example** 
Get source power from the selected dipole source.

```msf
p = getsourcepower([1.55e-6; 1.2e-6], 'FDTD::Dipole Source');

```
**See also**
[`getsourceintensity`](getsourceintensity.md), [`getsourcenorm`](getsourcenorm.md)
