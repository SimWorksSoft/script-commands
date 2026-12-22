---
title: 内置函数
description: 介绍远场分析、远场角谱法、光栅分析、Stack 求解器、逆向设计、色度学与模式重叠等内置函数。
keywords: Built-in Functions,Script Functions,Far-field analysis,Grating analysis,Stack solver,Inverse design,Chromaticity,Overlap
businessId: Script-Commands_built-in-functions
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: built-in-functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# 内置函数

## 远场分析

远场函数包括 `farfieldeql`、`farfieldeql2d` 和 `farfieldeqlprepareneardata`，可方便地在不同物理场景下实现远场投影。

- [`farfieldeqlprepareneardata`](farfieldeqlprepareneardata-zh.md)
- [`farfieldeql`](farfieldeql-zh.md)
- [`farfieldeql2d`](farfieldeql2d-zh.md)

## 远场角谱法

远场角谱法函数包括 `farfieldas` 和 `farfieldpolar`，可快速获得直角坐标系和球坐标系下的远场投影。
- [`farfieldas`](farfieldas-zh.md)
- [`farfieldpolar`](farfieldpolar-zh.md)
- [`farfield2dintegrate`](farfield2dintegrate-zh.md)

## 光栅分析

光栅函数包括 `grating`、`gratingvector`、`gratingpolar`、`gratingorder`、`gratingperiod`、`gratingu` 和 `gratingordercount`，可方便地计算周期性光栅结构的远场分布。
如果您的结构是非周期性的，请参见远场分析。

- [`grating`](grating-zh.md)
- [`gratingvector`](gratingvector-zh.md)
- [`gratingpolar`](gratingpolar-zh.md)
- [`gratingorder`](gratingorder-zh.md)
- [`gratingu`](gratingu-zh.md)
- [`gratingperiod`](gratingperiod-zh.md)
- [`gratingordercount`](gratingordercount-zh.md)

## Stack 求解器

Stack 求解器函数包括 `stackrt`、`stackfield`、`stackdipole` 和 `stackpurcell`。  
`stackrt` 和 `stackfield` 基于传输矩阵法（TMM），用于分析一维多层薄膜结构。  
在该方法中，每一层由一个传输矩阵表示，矩阵取决于该层的折射率、厚度和入射角。  
将所有层的矩阵相乘即可得到整体传输矩阵。  
基于该整体矩阵，`stackrt` 计算反射率和透射率，而 `stackfield` 计算内部电场和磁场分布。  
`stackdipole` 和 `stackpurcell` 解析计算无图形化多层膜堆中的偶极子发射（例如 OLED 微腔研究）：`stackdipole` 返回角辐射亮度、亮度和 CIE 1931 三刺激值；`stackpurcell` 返回珀塞尔（Purcell）因子和远场功率密度。  
`stackrt` 和 `stackfield` 函数支持对角各向异性层或双折射层。`stackdipole` 和 `stackpurcell` 支持各向同性和 z 轴双折射（$n_x = n_y$）材料、相干传播以及无损非相干层。

- [`stackrt`](stackrt-zh.md)
- [`stackfield`](stackfield-zh.md)
- [`stackdipole`](stackdipole-zh.md)
- [`stackpurcell`](stackpurcell-zh.md)

## 逆向设计

逆向设计函数支持拓扑优化工作流。`topoparamsto*` 系列函数将设计参数映射为材料折射率和梯度，并包含最小特征尺寸约束；`peaks` 生成地形图；`focusingfield` 返回聚焦场。

- [`topoparamstoindex`](topoparamstoindex-zh.md)
- [`topoparamstogradient`](topoparamstogradient-zh.md)
- [`topoparamstominfeaturesizeindicator`](topoparamstominfeaturesizeindicator-zh.md)
- [`topoparamstominfeaturegradient`](topoparamstominfeaturegradient-zh.md)
- [`peaks`](peaks-zh.md)
- [`focusingfield`](focusingfield-zh.md)

## 色度学

色度学函数包括 `chromatchfun`、`chromatch`、`chromatchxy`、`chromatchuv`、`lightsource` 和 `chromaspacexy`。给定光谱后，可通过上述函数计算其在色彩空间中的位置。例如，测试光谱如下所示：

```msf
# create a dummy spectrum
lambda=linspace(380,700,1000); # unit: nm
spectrum = exp(-(lambda-550).^2./(30).^2);

# show spectrum
figure;
plot(lambda, spectrum);
xlabel('lambda (nm)');
ylabel('spectrum');
title('spectrum');

```
光谱：

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/chromaticity_example_20241223.png)

该光谱在色度学函数介绍的示例部分中经常被使用。

- [`chromatchfun`](chromatchfun-zh.md)
- [`chromatch`](chromatch-zh.md)
- [`chromatchxy`](chromatchxy-zh.md)
- [`chromatchuv`](chromatchuv-zh.md)
- [`lightsource`](lightsource-zh.md)
- [`chromaspacexy`](chromaspacexy-zh.md)

## 模式重叠

在 FDE 求解器中，用户可以通过 _Mode Workspace_ 窗口和 _Overlap_ 窗口计算两个模式之间的重叠积分和功率耦合。重叠积分定义为：

$$ \text{overlap} = \left| \text{Re} \left[ \frac{\left( \int \mathbf{E_1} \times \mathbf{H^{*}_{2}}  d\mathbf{S} \right) \left( \int \mathbf{E_2} \times \mathbf{H^{*}_{1}}  d\mathbf{S} \right)}{\int \mathbf{E_1} \times \mathbf{H^{*}_{1}}  d\mathbf{S}} \right] \cdot \frac{1}{\text{Re} \left( \int \mathbf{E_2} \times \mathbf{H^{*}_{2}}  d\mathbf{S} \right)} \right| $$

该值用于量化两个光学模式之间的空间模式匹配程度。脚本提供了两个函数：`overlap` 用于直接计算两个指定模式之间的重叠度，`bestoverlap` 用于查找与目标模式最匹配的模式。

- [`overlap`](overlap-zh.md)
- [`bestoverlap`](bestoverlap-zh.md)
