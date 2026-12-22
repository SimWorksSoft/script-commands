---
title: gratingperiod
description: 介绍函数中 `gratingperiod` 命令的用途、语法和示例。
keywords: gratingperiod,Functions,函数
businessId: Script-Commands_gratingperiod
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# gratingperiod

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

返回光栅计算中使用的光栅周期（即仿真跨度）。

**语法**

|代码|功能|
|:---|:---|
|`d1=gratingperiod(myname);`|返回第一维的周期（适用于二维和三维）。|
|`[d1,d2]=gratingperiod(myname);`|返回第一维和第二维的周期（仅适用于三维）。|

上表中参数的含义说明如下：

|名称|类型|默认值|描述|
|:---|:---|:---|:---|
|mname|string|-|FDFP 监视器的名称|

**示例**

```msf
[d1,d2]=gratingperiod(myname)
```
结果：
```msf
d1 =
         2e-07

d2 =
         2e-07
```

**另见**

[`grating`](grating-zh.md), [`gratingvector`](gratingvector-zh.md), [`gratingpolar`](gratingpolar-zh.md), [`gratingorder`](gratingorder-zh.md), [`gratingu`](gratingu-zh.md), [`gratingordercount`](gratingordercount-zh.md)
