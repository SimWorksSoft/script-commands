---
title: getdipolepower
description: 介绍数据获取中 `getdipolepower` 命令的用途、语法和示例。
keywords: getdipolepower,Getting Data,数据获取
businessId: Script-Commands_getdipolepower
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getdipolepower

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**描述**
获取指定偶极子光源的偶极子功率。

**语法**
|代码|功能|
|:---|:---|
|`getdipolepower(lambda);`|获取所有偶极子光源在指定波长 *lambda*（单位：m）处的偶极子功率。|
|`getdipolepower(lambda, 'dipole_source_name');`|获取指定偶极子光源在指定波长 *lambda*（单位：m）处的偶极子功率。|

**另见**
[`getsourcepower`](getsourcepower-zh.md)
