---
title: farfieldeql
description: 介绍函数中 `farfieldeql` 命令的用途、语法和示例。
keywords: farfieldeql,Functions,函数
businessId: Script-Commands_farfieldeql
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfieldeql

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

`farfieldeql` 将预定义监视器上的任意表面场投影到由向量列表定义的一系列点上。每个计算点的 X/Y/Z 坐标按元素逐一取自向量列表。该命令返回直角坐标系下的三个电场分量 $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$。该函数可用于二维和三维仿真。

**语法**

|代码|功能|
|:---|:---|
|`[Ex, Ey, Ez] = farfieldeql(z, x, 0, nearfield, index_n2f);`|返回直角坐标系下的远场投影，包含三个电场分量 $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$，可用于二维仿真。每个分量的大小由 *z*、*x* 向量的长度决定。|
|`[Ex, Ey, Ez] = farfieldeql(x, y, z, nearfield, index_n2f);`|返回直角坐标系下的远场投影，包含三个电场分量 $E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff}$，可用于三维仿真。每个分量的大小由 *x*、*y*、*z* 向量的长度决定。|

上表中各参数的含义说明如下：

|名称|类型|默认值|描述|
|:---|:---|:---|:---|
|x|vector|-|计算远场的网格点 x 坐标。建议使用列向量。X 的长度为 L 或 1。|
|y|vector|-|计算远场的网格点 y 坐标。建议使用列向量。Y 的长度为 L 或 1。|
|z|vector|-|计算远场的网格点 z 坐标。建议使用列向量。Z 的长度为 L 或 1。|
|nearfield|struct|-|由 `farfieldeqlprepareneardata` 函数准备的用于远场投影的近场数据。|
|index_n2f|num|1（可选）|近场到远场传输过程的背景折射率。|

**farfieldeql 与 farfieldeql2d 的对比**

远场投影空间的定义与仿真空间的选择：

|-|二维仿真|三维仿真|
|:-:|:-:|:-:|
|一维投影|`farfieldeql`|`farfieldeql`|
|二维投影|`farfieldeql2d`|`farfieldeql2d`|
|三维投影|-|`farfieldeql`|

> 注意：$E^{ff}(E_{x}^{ff}, E_{y}^{ff}, E_{z}^{ff})$ 为精确结果，但散射体的远场应将“闭合盒（closed box）”或远场分析组上所有监视器的投影相加。

**示例**

```msf
# define phi in dashboard
phi = linspace(0, 360, 180);
# 3D simulation of 1D farfield
# define the projection plane
x = -sind(phi);
y = cosd(phi);
z = 0;
# calculate far field
myname = "FDTD::far field from a closed box::xp";
nearfield = farfieldeqlprepareneardata(myname);
[Ex_xp, Ey_xp, Ez_xp] = farfieldeql(x, y, z,nearfield);
# show the far field
figure;
polar(phi*pi/180, abs(Ex_xp),'b');
figure;
polar(phi*pi/180, abs(Ey_xp),'b');
figure;
polar(phi*pi/180, abs(Ez_xp),'b');
```

结果：
abs(Ex_xp)：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_example_Ex.png)

abs(Ey_xp)：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_example_Ey.png)

abs(Ez_xp)：
![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/farfield_example_Ez.png)

**另见**

[`farfieldeqlprepareneardata`](farfieldeqlprepareneardata-zh.md), [`farfieldeql2d`](farfieldeql2d-zh.md)
