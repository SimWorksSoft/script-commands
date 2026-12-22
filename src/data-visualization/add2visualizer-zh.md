---
title: add2visualizer
description: 介绍数据可视化中 `add2visualizer` 命令的用途、语法和示例。
keywords: add2visualizer,Data Visualization,数据可视化
businessId: Script-Commands_add2visualizer
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# add2visualizer

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
向已有的可视化器（visualizer）中添加数据。

**语法**
|代码|功能|
|:---|:---|
|`add2visualizer( dataset, visualizer number )`|该命令将数据添加到已有的可视化器中。如果不存在与指定编号对应的可视化器，则忽略该命令。|

**示例**
本示例创建一个随机数的三维数据集，并在可视化器中绘制。随后再创建一个数据集，并使用 `add2visualizer` 将其添加到该可视化器中。
```msf
nPts = 10;
x = 1:nPts;
y = 1:nPts;
z = 1:nPts;
visualize(x);
data=rand(nPts,nPts,nPts);
dataset = matrixdataset("dataset");
dataset.addparameter("x",x);
dataset.addparameter("y",y);
dataset.addparameter("z",z);
dataset.addattribute("data",data);
visualize(dataset);
dataset2 = matrixdataset("dataset2");
dataset2.addparameter("x",x);
dataset2.addparameter("y",y);
dataset2.addparameter("z",z);
dataset2.addattribute("data",data+10);
add2visualizer(dataset2,2);
```

结果：
![visualize](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/Script_Commands_visualize.png)

![add2visualizer](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/Script_Commands_add2visualizer.png)

**另见**
[`visualize`](visualize-zh.md)
