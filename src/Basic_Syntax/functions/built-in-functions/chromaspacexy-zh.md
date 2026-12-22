---
title: chromaspacexy
description: 介绍函数中 `chromaspacexy` 命令的用途、语法和示例。
keywords: chromaspacexy,Functions,函数
businessId: Script-Commands_chromaspacexy
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# chromaspacexy

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

根据给定的光谱功率分布（反射场景）、光源以及颜色匹配函数，返回计算得到的色彩空间中的 $x$ 和 $y$ 坐标。

光谱功率分布为：
$$P(\lambda)=I(\lambda)R(\lambda)$$

其中 $I(\lambda)$ 是光源的相对辐射光谱，$R(\lambda)$ 是光谱功率分布（仿真得到的反射光谱）。三刺激值 $X, Y$ 和 $Z$ 通过以下公式计算：

$$X=\frac{1}{K}\int_{L} \bar{x}(\lambda)P(\lambda)d\lambda$$
$$Y=\frac{1}{K}\int_{L} \bar{y}(\lambda)P(\lambda)d\lambda$$
$$Z=\frac{1}{K}\int_{L} \bar{z}(\lambda)P(\lambda)d\lambda$$

其中，$\bar{x},\bar{y}$ 和 $\bar{z}$ 为 CIE 标准观察者函数，积分在可见光范围 $L$ 内计算。$K$ 为归一化常数：

$$K=\int_{L} \bar{y}(\lambda)I(\lambda)d\lambda$$

通过归一化可得到 CIE 色度坐标 ($x, y, z$)：

$$x=\frac{X}{X+Y+Z}$$
$$y=\frac{Y}{X+Y+Z}$$
$$z=\frac{Z}{X+Y+Z}=1-x-y$$

值得注意的是，由于入射光源的强度已归一化，($x, y, z$) 中只有两个值是独立的。

**语法**

|代码|功能|
|:---|:---|
|`[x,y] = chromaspacexy(spectrum,light,lambda);`|根据由 *spectrum* 指定的光谱功率分布、由 *light* 指定的光源以及 *CIE 1931* 色度系统的颜色匹配函数，返回色彩空间中的 $x$ 和 $y$ 坐标。|
|`[x,y] = chromaspacexy(spectrum,light,lambda,'chromaticity_system');`|根据由 *spectrum* 指定的光谱功率分布、由 *light* 指定的光源以及由 *'chromaticity_system'* 指定的色度系统颜色匹配函数，返回色彩空间中的 $x$ 和 $y$ 坐标。参数 *'chromaticity_system'* 可以为 *'CIE 1931'* 或 *'CIE 1964'*。|

**示例**

```msf
# create a dummy spectrum
lambda = linspace(380, 700, 500); # unit: nm
spectrum = exp(-(lambda-550).^2./(30).^2); # spectrum

# light source using D65
light_D65 = lightsource('D65'); 

# to gain the light source in desired wavelength points
light_source=interp(light_D65(2, :), light_D65(1, :), lambda); 

light=[lambda; light_source];

[x, y] = chromaspacexy(spectrum, light, lambda, 'CIE 1931');
```
