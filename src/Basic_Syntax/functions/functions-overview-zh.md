---
title: 函数
description: 介绍自定义函数，以及用于处理复杂物理问题的内置分析函数。
keywords: User-defined function,Analysis function,Farfield,Farfieldeql,Function handle,Chromaticity,Chromaticity function,Chromatchuv 
businessId: Script-Commands_functions
language: zh-CN
sort:
published: true
date: 2024-03-04T08:43:58.799Z
tags: analysis_functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# 函数

**本节介绍函数，包括自定义函数以及用于处理复杂物理问题的高级内置分析函数。**

## 自定义函数

脚本库允许用户定义自己的脚本函数，以便便捷地实现高级操作，并使代码更具复用性、可维护性和可读性。此外，脚本库还提供了多种针对自定义函数的实用操作。

- [`user function`](user-function-zh.md)
- [`nargin`](nargin-zh.md)
- [`nargout`](nargout-zh.md)
- [`clearfunctions`](clearfunctions-zh.md)
- [`function handle`](function-handle-zh.md)

## 内置函数

### 远场分析

远场分析函数包括 `farfieldeql`、`farfieldeql2d` 和 `farfieldeqlprepareneardata`，可便捷地用于在不同物理场景下实现远场投影。

- [`farfieldeqlprepareneardata`](built-in-functions/farfieldeqlprepareneardata-zh.md)
- [`farfieldeql`](built-in-functions/farfieldeql-zh.md)
- [`farfieldeql2d`](built-in-functions/farfieldeql2d-zh.md)

### 远场角谱法

远场角谱法函数包括 `farfieldas` 和 `farfieldpolar`，可快速获取笛卡尔坐标系和球坐标系下的远场投影。
- [`farfieldas`](built-in-functions/farfieldas-zh.md)
- [`farfieldpolar`](built-in-functions/farfieldpolar-zh.md)
- [`farfield2dintegrate`](built-in-functions/farfield2dintegrate-zh.md)

### 光栅分析

光栅分析函数包括 `grating`、`gratingvector`、`gratingpolar`、`gratingorder`、`gratingperiod`、`gratingu` 和 `gratingordercount`，可便捷地用于计算周期性光栅结构的远场。
如果您的结构不是周期性的，请参见远场分析。

- [`grating`](built-in-functions/grating-zh.md)
- [`gratingvector`](built-in-functions/gratingvector-zh.md)
- [`gratingpolar`](built-in-functions/gratingpolar-zh.md)
- [`gratingorder`](built-in-functions/gratingorder-zh.md)
- [`gratingu`](built-in-functions/gratingu-zh.md)
- [`gratingperiod`](built-in-functions/gratingperiod-zh.md)
- [`gratingordercount`](built-in-functions/gratingordercount-zh.md)

### Stack 求解器

Stack 求解器函数包括 `stackrt`、`stackfield`、`stackdipole` 和 `stackpurcell`。  
`stackrt` 和 `stackfield` 基于传输矩阵法（TMM），用于分析一维多层薄膜结构。  
在该方法中，每一层由一个传输矩阵表示，矩阵取决于该层的折射率、厚度和入射角。  
将所有层的矩阵相乘即可得到总传输矩阵。  
基于该总矩阵，`stackrt` 用于计算反射率和透射率，而 `stackfield` 用于计算内部电场和磁场分布。  
`stackdipole` 和 `stackpurcell` 用于解析计算无图形化多层膜堆叠中的偶极子辐射（例如 OLED 微腔研究）：`stackdipole` 返回角辐射亮度、光亮度和 CIE 1931 三刺激值；`stackpurcell` 返回珀塞尔因子（Purcell factor）和远场功率密度。  
`stackrt` 和 `stackfield` 函数支持对角各向异性层或双折射层。`stackdipole` 和 `stackpurcell` 支持各向同性和 z 轴双折射（$n_x = n_y$）材料、相干传播以及无损耗非相干层。

- [`stackrt`](built-in-functions/stackrt-zh.md)
- [`stackfield`](built-in-functions/stackfield-zh.md)
- [`stackdipole`](built-in-functions/stackdipole-zh.md)
- [`stackpurcell`](built-in-functions/stackpurcell-zh.md)

### 逆向设计

逆向设计函数支持拓扑优化工作流。`topoparamsto*` 系列函数可将设计参数映射为材料折射率和梯度，并包含最小特征尺寸约束；`peaks` 用于生成地形图，`focusingfield` 返回聚焦场。


- [`topoparamstoindex`](built-in-functions/topoparamstoindex-zh.md)
- [`topoparamstogradient`](built-in-functions/topoparamstogradient-zh.md)
- [`topoparamstominfeaturesizeindicator`](built-in-functions/topoparamstominfeaturesizeindicator-zh.md)
- [`topoparamstominfeaturegradient`](built-in-functions/topoparamstominfeaturegradient-zh.md)
- [`peaks`](built-in-functions/peaks-zh.md)
- [`focusingfield`](built-in-functions/focusingfield-zh.md)

### 色度学

色度学函数包括 `chromatchfun`、`chromatch`、`chromatchxy`、`chromatchuv`、`lightsource` 和 `chromaspacexy`。给定光谱后，可通过上述函数计算其在色彩空间中的位置。例如，用于测试的光谱如下所示：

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
光谱图：

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/chromaticity_example_20241223.png)

该光谱常用于色度学函数介绍的示例部分。


- [`chromatchfun`](built-in-functions/chromatchfun-zh.md)
- [`chromatch`](built-in-functions/chromatch-zh.md)
- [`chromatchxy`](built-in-functions/chromatchxy-zh.md)
- [`chromatchuv`](built-in-functions/chromatchuv-zh.md)
- [`lightsource`](built-in-functions/lightsource-zh.md)
- [`chromaspacexy`](built-in-functions/chromaspacexy-zh.md)

### 模式重叠

在 FDE 求解器中，用户可以通过 *Mode Workspace* 窗口和 *Overlap* 窗口计算两个模式之间的重叠积分和功率耦合。重叠积分定义为：

$$ \text{overlap} = \left| \text{Re} \left[ \frac{\left( \int \mathbf{E_1} \times \mathbf{H^{*}_{2}}  d\mathbf{S} \right) \left( \int \mathbf{E_2} \times \mathbf{H^{*}_{1}}  d\mathbf{S} \right)}{\int \mathbf{E_1} \times \mathbf{H^{*}_{1}}  d\mathbf{S}} \right] \cdot \frac{1}{\text{Re} \left( \int \mathbf{E_2} \times \mathbf{H^{*}_{2}}  d\mathbf{S} \right)} \right| $$

该值用于量化两个光学模式之间的空间模式匹配程度。脚本提供了两个函数：`overlap` 用于直接计算两个指定模式之间的重叠度，`bestoverlap` 用于查找与目标模式最匹配的模式。

- [`overlap`](built-in-functions/overlap-zh.md)
- [`bestoverlap`](built-in-functions/bestoverlap-zh.md)
