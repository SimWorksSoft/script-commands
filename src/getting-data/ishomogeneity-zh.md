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
**描述**
检查材料的折射率是否与折射率监视器测得的折射率一致。

**语法**
|代码|功能|
|:---|:---|
|`ret = ishomogeneity(myname,index0,epsilon);`|检查材料折射率 *index0* 是否与名为 *myname* 的折射率监视器测得的折射率一致。如果 *abs(real(index - index0))* 的每个元素都小于 *0.5\* epsilon*，则返回 1，否则返回 0。|
|`ret = ishomogeneity(myname,index0);`|检查材料折射率 *index0* 是否与名为 *myname* 的折射率监视器测得的折射率一致。此情况下 *epsilon* 为 2.2205e-16。|
|`ret = ishomogeneity(myname);`|检查材料折射率 *index0* 是否与名为 *myname* 的折射率监视器测得的折射率一致。此情况下 *index0* 和 *epsilon* 分别为 1 和 2.2205e-16。|

**另见**
[`getdata`](getdata-zh.md)
