---
title: farfieldeql2d
description: 介绍函数中 `farfieldeql2d` 命令的用途、语法和示例。
keywords: farfieldeql2d,Functions,函数
businessId: Script-Commands_farfieldeql2d
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfieldeql2d

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

`farfieldeql2d` 将预定义监视器上的任意表面场投影到由向量列表定义的一系列点上。每个计算点的 X/Y/Z 坐标由向量列表生成为二维/三维网格坐标。该命令返回直角坐标系下的三个电场分量 $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$。该函数可用于二维和三维仿真，用于计算二维投影面上的远场投影。

**语法**

|代码|功能|
|:---|:---|
|`[Ex, Ey, Ez] = farfieldeql2d(z, x, 0, nearfield, index_n2f);`|返回直角坐标系下的远场投影，包含三个电场分量 $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$，可用于二维仿真。每个分量的大小由 *z*、*x* 向量的长度决定。|
|`[Ex, Ey, Ez] = farfieldeql2d(x, y, z, nearfield, index_n2f);`|返回直角坐标系下的远场投影，包含三个电场分量 $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$，可用于三维仿真。每个分量的大小由 *x*、*y*、*z* 向量的长度决定。|

上表中各参数的含义说明如下：

|名称|类型|默认值|描述|
|:---|:---|:---|:---|
|x|vector|-|计算远场的网格点 x 坐标。建议使用列向量。X 的长度为 M 或 1。|
|y|vector|-|计算远场的网格点 y 坐标。建议使用列向量。Y 的长度为 N 或 1。|
|z|vector|-|计算远场的网格点 z 坐标。建议使用列向量。Z 的长度为 P 或 1。|
|nearfield|struct|-|由 `farfieldeqlprepareneardata` 函数准备的用于远场投影的近场数据。|
|index_n2f|num|1（可选）|近场到远场传输过程的背景折射率。|

**示例**

```msf
# 2D simulation of 2D farfield
# define the projection plane
z = linspace(-1, 1, 72);
x = linspace(-1, 1, 70);
y = 0;

# calculate farfield
myname = "FDTD::far field from a closed box::zp";
nearfield = farfieldeqlprepareneardata(myname);
[Ez_xp, Ex_xp, Ey_xp] = farfieldeql2d(z, x, 0, nearfield);

# show the far field
figure;
image(x, z, abs(Ex_xp));
figure;
image(x, z, abs(Ey_xp));
figure;
image(x, z, abs(Ez_xp));
```

结果：

Ex_xp：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield2d_example_Ex.png)

Ey_xp：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield2d_example_Ey.png)

Ez_xp：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield2d_example_Ez.png)

**参考文献**

C. A. Balanis, Antenna Theory and Design, 4th Edition. John Wiley & Sons , 2016.

**另见**

[`farfieldeqlprepareneardata`](farfieldeqlprepareneardata-zh.md), [`farfieldeql`](farfieldeql-zh.md)
