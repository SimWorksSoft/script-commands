---
title: focusingfield
description: 介绍函数中 `focusingfield` 命令的用途、语法和示例。
keywords: focusingfield,Functions,函数
businessId: Script-Commands_focusingfield
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# focusingfield

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

以结构体（struct）形式返回聚焦场，包括 $E(E_{x}, E_{y}, E_{z})$ 和 $H(H_{x}, H_{y}, H_{z})$。

**语法**

|代码|功能|
|:---|:---|
|`[E, H] = focusingfield(lambda, NA, k_num, index, distance);`|根据输入参数返回聚焦场。|
|`[E, H] = focusingfield(lambda, NA, k_num, index);`|根据输入参数返回聚焦场。此时 *distance* 为 0。|
|`[E, H] = focusingfield(lambda, NA, k_num);`|根据输入参数返回聚焦场。此时 *distance* 和 *index* 分别为 0 和 1。|
|`[E, H] = focusingfield(lambda, NA);`|根据输入参数返回聚焦场。此时 *distance*、*index*、*k_num* 分别为 0、1 和 200。|

上表中各参数的含义说明如下：

|名称|类型|默认值|描述|
|:---|:---|:---|:---|
|lambda|number|--|波长（单位：m）|
|NA|number|--|数值孔径（单位：m）|
|k_num|number|200|k 空间的采样点数|
|index|number|1|折射率|
|distance|number|0|距离（单位：m）|

**示例**

```msf
[E, H] = focusingfield(1e-6, 2, 300, 1, 1);

E_mag = sqrt(abs(E.Ex).^2 + abs(E.Ey).^2 + abs(E.Ez).^2);

figure;
image(E_mag);
title('E magnitude');

```

结果：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/focusingfield_example.png)

**另见**

[`peaks`](peaks-zh.md)
