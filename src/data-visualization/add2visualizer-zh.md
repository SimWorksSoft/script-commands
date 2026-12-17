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
**Description**
Adds data to an existing visualizer.

**Syntax**
|Code|Function|
|:---|:---|
|`add2visualizer( dataset, visualizer number )`|This command adds data to an existing visualizer. If there is no visualizer corresponding to the visualizer number, then the command is ignored. |

**Example**
This example creates a 3D dataset of random numbers and plots it in the visualizer. An additional dataset is created and added to the visualizer using add2visualizer.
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

Result:
![visualize](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/Script_Commands_visualize.png)

![add2visualizer](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/Script_Commands_add2visualizer.png)
 **See also**
 [`visualize`](visualize-zh.md)
