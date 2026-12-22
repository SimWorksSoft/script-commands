---
title: farfield2dintegrate
description: 介绍函数中 `farfield2dintegrate` 命令的用途、语法和示例。
keywords: farfield2dintegrate,Functions,函数
businessId: Script-Commands_farfield2dintegrate
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfield2dintegrate

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

计算二维仿真中远场投影在特定 theta 角度范围内的积分。

**语法**

|代码|功能|
|:---|:---|
|`E2_integrate = farfield2dintegrate(E2, theta, theta0, halfangle)`|返回二维仿真中远场投影在特定 theta 角度范围内的积分。|

上表中各参数的含义说明如下：

|名称|类型|默认值|描述|
|:---|:---|:---|:---|
|E2|matrix|--|二维仿真中由 `farfieldas` 得到的电场强度。|
|theta|vector|--|远场半圆环的投影角度。|
|theta0|num|0|积分范围的中心角度。theta0 应在 -90 到 90 度之间。|
|halfangle|num|90|积分范围的半角宽度。halfangle 应在 0 到 90 度之间。|

> 注意：虽然角度以度为单位提供，但实际积分计算是以弧度执行的。

**示例**

```msf
k_num = 1000;
ut = linspace(-1, 1, k_num);
myname = "FDTD::field";
[Exfm, Eyfm, Ezfm] = farfieldas(myname, 1, 1, k_num);
E2 = abs(Exfm).^2 + abs(Eyfm).^2 + abs(Ezfm).^2;
theta=asind(ut);
E2_integrate = farfield2dintegrate(E2, theta, 0, 90)
```
结果：
```msf
E2_integrate = 2.29694839e-06
```

**参考文献**

Allen Taflove, Computational Electromagnetics: The Finite-Difference Time-Domain Method. Boston: Artech House, 2005.
