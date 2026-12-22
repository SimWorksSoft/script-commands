---
title: chromatchfun
description: 介绍函数中 `chromatchfun` 命令的用途、语法和示例。
keywords: chromatchfun,Functions,函数
businessId: Script-Commands_chromatchfun
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# chromatchfun

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

返回指定波长波段（单位：nm）内 *CIE 1931* 或 *CIE 1964* 色度系统的颜色匹配函数组 $\bar{x}$、$\bar{y}$、$\bar{z}$，结果为无量纲量。

**语法**

|代码|功能|
|:---|:---|
|`D = chromatchfun('chromaticity_system');`|获取默认波长波段内指定的颜色匹配函数组。参数 *'chromaticity_system'* 可以为 *'CIE 1931'* 或 *'CIE 1964'*。结果 *D* 的第一行为波长（单位：nm），第二、三、四行分别为 $\bar{x}$、$\bar{y}$、$\bar{z}$。|
|`D = chromatchfun('chromaticity_system', lambda);`|获取由波长参数 *lambda* 指定的波长波段内的颜色匹配函数组。参数 *'chromaticity_system'* 可以为 *'CIE 1931'* 或 *'CIE 1964'*。结果 *D* 的第一行为波长（单位：nm），第二、三、四行分别为 $\bar{x}$、$\bar{y}$、$\bar{z}$。|

**示例**  

本示例展示了如何获取可用的颜色匹配函数列表并将其绘制出来。

```msf
D1 = chromatchfun('CIE 1931'); # CIE 1931
D2 = chromatchfun('CIE 1964'); # CIE 1964

plot(D1(1, :), D1(2, :), 'r');
holdon;
plot(D1(1, :), D1(3, :), 'g');
holdon;
plot(D1(1, :), D1(4,: ), 'b');
holdon;
plot(D2(1, :), D2(2, :), 'm--');
holdon;
plot(D2(1, :), D2(3, :), 'c--');
holdon;
plot(D2(1, :), D2(4, :), 'k--');
legend('xbar(CIE 1931)', 'ybar(CIE 1931)', 'zbar(CIE 1931)', 'xbar(CIE 1964)', 'ybar(CIE 1964)', 'zbar(CIE 1964)');
xlabel('wavelength(nm)');
ylabel('Color matching functions');
title('CIE 1931 and CIE 1964');

```

结果：

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/chromatchfun_example_20241018.png)

**另见**

[`chromatch`](chromatch-zh.md)
