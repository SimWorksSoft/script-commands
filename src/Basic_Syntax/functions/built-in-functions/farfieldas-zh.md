---
title: farfieldas
description: 介绍函数中 `farfieldas` 命令的用途、语法和示例。
keywords: farfieldas,Functions,函数
businessId: Script-Commands_farfieldas
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfieldas

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

返回分解为平面波谱（或傅里叶级数）的远场。在三维仿真中，远场被投影到半径为 1 米的半球面上；在二维仿真中，远场被投影到半径为 1 米的半圆环上。

**语法**

|代码|功能|
|:---|:---|
|`[Exfm, Eyfm, Ezfm] = farfieldas(myname, lambda_i, index, k_num1, k_num2);`|将指定的 FDFP 监视器投影到远场，其中 `index` 指定 FDFP 监视器位置处的折射率。返回直角坐标系下的远场投影，包含三个电场分量 $E_x^{fm}, E_y^{fm}, E_z^{fm}$，适用于三维仿真。若投影 1 个波长点，返回 $N \times M$ 矩阵；若投影多于 1 个波长点，返回 $N \times M \times P$ 矩阵，其中 $N$ 和 $M$ 对应投影分辨率（`k_num1` 和 `k_num2`），$P$ 对应投影的频率点数。|
|`[Exfm, Eyfm, Ezfm] = farfieldas(myname, lambda_i, index, k_num1 );`|将指定的 FDFP 监视器投影到远场，其中 `index` 指定 FDFP 监视器位置处的折射率。返回直角坐标系下的远场投影，包含三个电场分量 $E_x^{fm}, E_y^{fm}, E_z^{fm}$，适用于二维仿真。结果为 $N \times M$ 矩阵，第一维为远场投影分辨率，第二维为投影的波长点数。|

上表中各参数的含义说明如下：

|名称|类型|默认值|描述|
|:---|:---|:---|:---|
|myname|string|--|FDFP 监视器的名称|
|lambda_i|vector|1|波长点的序号|
|index|number|1|FDFP 监视器中心处的折射率|
|k_num1|number|200(3D), 1000(2D)|$k_x$ 的采样点数|
|k_num2|number|200(3D)|$k_y$ 的采样点数|

**示例**

本示例演示如何计算三维监视器的远场。使用电场强度 $|E|^2$ 表示远场结果。

```msf
# 3D simulation
# 1m far-field hemisphere
k_num1 = 200;
k_num2 = 200;
ux = linspace(-1,1,k_num1);
uy = linspace(-1,1,k_num2);

myname = "FDTD::field";
[Exfm, Eyfm, Ezfm] = farfieldas(myname, 1, 1, k_num1, k_num2);
E2 = abs(Exfm).^2 + abs(Eyfm).^2 + abs(Ezfm).^2;
image(ux, uy, E2);
```

$|E|^2$：

![E2](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldas_E2.png)

**另见**

[`farfieldeql`](farfieldeql-zh.md), [`farfieldeql2d`](farfieldeql2d-zh.md)
