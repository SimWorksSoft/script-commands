---
title: farfieldpolar
description: 介绍函数中 `farfieldpolar` 命令的用途、语法和示例。
keywords: farfieldpolar,Functions,函数
businessId: Script-Commands_farfieldpolar
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfieldpolar

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

返回二维或三维仿真中分解为平面波谱（或傅里叶级数）的球坐标系远场。对于三维仿真，返回 $E_r, E_{\theta}, E_{\phi}$；对于二维仿真，返回 $E_r, E_{\theta}, E_z$。

**语法**

|代码|功能|
|:---|:---|
|`[Er, Eth, Ephi] = farfieldpolar(myname, lambda_i, index, k_num1, k_num2);`|将指定的 FDFP 监视器投影到远场，其中 `index` 指定 FDFP 监视器位置处的折射率。返回球坐标系下的远场投影，包含三个电场分量 $E_r, E_{\theta}, E_{\phi}$，适用于三维仿真。若投影 1 个波长点，返回 $N \times M$ 矩阵；若投影多于 1 个波长点，返回 $N \times M \times P$ 矩阵，其中 $N$ 和 $M$ 对应投影分辨率（`k_num1` 和 `k_num2`），$P$ 对应投影的频率点数。|
|`[Er, Eth, Ez] = farfieldpolar(myname, lambda_i, index, k_num1);`|将指定的 FDFP 监视器投影到远场，其中 `index` 指定 FDFP 监视器位置处的折射率。返回球坐标系下的远场投影，包含三个电场分量 $E_r, E_{\theta}, E_z$，适用于二维仿真。结果为 $N \times M$ 矩阵，第一维为远场投影分辨率，第二维为投影的波长点数。|

**示例**

本示例演示如何计算指定监视器的远场。

```msf
# 3D simulation
# 1m far-field hemisphere
k_num1 = 200;
k_num2 = 200;
ux = linspace(-1, 1, k_num1);
uy = linspace(-1, 1, k_num2);

myname = "FDTD::field";
[Er, Eth, Ephi] = farfieldpolar(myname, 1, 1, k_num1, k_num2);
figure;
image(ux, uy, abs(Er));
figure;
image(ux, uy, abs(Eth));
figure;
image(ux, uy, abs(Ephi));
```
abs(Er)：

![Er](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldpolar_Er.png)

abs(Eth)：

![Eth](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldpolar_Eth.png)

abs(Ephi)：

![Ephi](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_farfieldpolar_Ephi.png)

**另见**

[`farfieldas`](farfieldas-zh.md)
