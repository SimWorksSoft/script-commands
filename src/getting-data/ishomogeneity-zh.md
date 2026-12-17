---
title: ishomogeneity
description: 介绍数据获取中 `ishomogeneity` 命令的用途、语法和示例。
keywords: ishomogeneity,Getting Data,数据获取
businessId: Script-Commands_ishomogeneity
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# ishomogeneity

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD)
**Description**
Checks out whether the refractive index of the material is same as the index from index monitor.

**Syntax**
|Code	|Function|
|:---|:---|
|`ret = ishomogeneity(myname,index0,epsilon);`|Checks out whether the refractive index of the material *index0* is same as the index from the index monitor named *myname*. If each element of *abs(real(index - index0))* is smaller than *0.5\* epsilon*,  returns 1, otherwise returns 0. |
|`ret = ishomogeneity(myname,index0);`|Checks out whether the refractive index of the material *index0* is same as the index from the index monitor named *myname*. In this case, the *epsilon* is 2.2205e-16 .|
|`ret = ishomogeneity(myname);`|Checks out whether the refractive index of the material *index0* is same as the index from the index monitor named *myname*. In this case, the *index0* and *epsilon* are 1 and 2.2205e-16 respectively.|

**See also**
[`getdata`](getdata-zh.md)
