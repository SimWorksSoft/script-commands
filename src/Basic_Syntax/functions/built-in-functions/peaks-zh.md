---
title: peaks
description: 介绍函数中 `peaks` 命令的用途、语法和示例。
keywords: peaks,Functions,函数
businessId: Script-Commands_peaks
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# peaks

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**

生成地形图。

**语法**

|代码|功能|
|:---|:---|
|`peaks(num);`|根据指定函数返回 *num* \* *num* 的结果矩阵。|
|`peaks(num_1, num_2);`|根据指定函数返回 *num_1* \* *num_2* 的结果矩阵。|

**示例**

```msf
maps = peaks(200,300);

figure;
image(maps);
title('maps');
```
结果：

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/peaks_example.png)
