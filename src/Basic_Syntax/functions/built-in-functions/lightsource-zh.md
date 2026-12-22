---
title: lightsource
description: 介绍函数中 `lightsource` 命令的用途、语法和示例。
keywords: lightsource,Functions,函数
businessId: Script-Commands_lightsource
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# lightsource

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

从可用的 *D50*、*D65* 或 *Standard Illuminant A* 光源列表中返回所需的光源数据。

**语法**

|代码|功能|
|:---|:---|
|`S = lightsource('function');`|从可用光源列表中获取所需的光源数据。在该函数中，数字 1 表示 "D50"，数字 2 表示 "D65"，数字 3 表示 "Standard Illuminant A"。结果矩阵 *S* 的第一行为波长（单位：nm），第二行为光源的相对辐射光谱。|

**示例**

本示例展示了如何获取可用的光源列表并将其绘制出来。

```msf
# The first row is the wavelength,(360-830), unit: nm
# The second row is the relative radiance spectrum of the light source.

D50 = lightsource('D50'); # D50
D65 = lightsource('D65'); # D65
Standard_Illuminant_A = lightsource('Standard Illuminant A'); # Standard Illuminant A

# plot 
figure;
plot(D50(1, :),D50(2, :), 'r');
holdon;
plot(D65(1, :),D65(2, :), 'b');
holdon;
plot(Standard_Illuminant_A(1, :), Standard_Illuminant_A(2, :), 'k');
legend('D50', 'D65', 'Standard_Illuminant_A');
xlabel('wavelength(nm)');
ylabel('light source');
legend('D50', 'D65', 'Standard_Illuminant_A');
title('light source : D50, D65, Standard_Illuminant_A');

```

结果：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/lightsource_example.png)

**另见**

[`chromaspacexy`](chromaspacexy-zh.md)
