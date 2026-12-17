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

**Description**

Calculate the integration of far-field projection over a certain range of theta in 2D simulation.

**Syntax**

|Code|Function|
|:---|:---|
|`E2_integrate = farfield2dintegrate(E2, theta, theta0, halfangle)`|Returns the integration of far-field projection over a certain range of theta in 2D simulation.|

The meanings of the parameters in the above tabulation are illustrated as following:

|name|type|default|description|
|:---|:---|:---|:---|
|E2|matrix|--|The electric field intensity from farfieldas in 2D simulation.|
|theta|vector|--|The projection angle of the far-field semicircular ring.|
|theta0|num|0|Center angle of the integration range. Theta0 should be between -90 to 90 degrees.|
|halfangle|num|90|Half angle width of the integration range. Halfangle should be between 0 to 90 degrees.|

> Notice: While the angles are provided in degrees, the actual integration is executed in radians.

**Example**

```msf
k_num = 1000;
ut = linspace(-1, 1, k_num);
myname = "FDTD::field";
[Exfm, Eyfm, Ezfm] = farfieldas(myname, 1, 1, k_num);
E2 = abs(Exfm).^2 + abs(Eyfm).^2 + abs(Ezfm).^2;
theta=asind(ut);
E2_integrate = farfield2dintegrate(E2, theta, 0, 90)
```
Result:
```msf
E2_integrate = 2.29694839e-06
```
**Reference**
Allen Taflove, Computational Electromagnetics: The Finite-Difference Time-Domain Method. Boston: Artech House, 2005.
