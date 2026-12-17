---
title: getdipolepower
description: Gets dipole power from the designated dipole source.
keywords: getdipolepower,Getting Data,数据获取
businessId: Script-Commands_getdipolepower
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getdipolepower

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD)
**Description**
Gets dipole power from the designated dipole source.

**Syntax**
|Code|Function|
|:---|:---|
|`getdipolepower(lambda);`|Gets dipole power at the specified wavelength *lambda* (unit: m) from all the dipole sources.|
|`getdipolepower(lambda, 'dipole_source_name');`|Gets dipole power at the specified wavelength *lambda* (unit: m) from the designated dipole source.|

**See also**
[`getsourcepower`](getsourcepower.md)
