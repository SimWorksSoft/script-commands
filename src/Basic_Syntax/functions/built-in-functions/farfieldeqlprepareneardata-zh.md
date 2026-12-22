---
title: farfieldeqlprepareneardata
description: 介绍函数中 `farfieldeqlprepareneardata` 命令的用途、语法和示例。
keywords: farfieldeqlprepareneardata,Functions,函数
businessId: Script-Commands_farfieldeqlprepareneardata
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# farfieldeqlprepareneardata

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

返回为远场投影准备的近场数据。数据以 `struct` 数据类型返回，包含 *dS, lambda0, nv, aMesh, J, M*。其中 *dS* 为积分微元，*lambda0* 为监视器波长，*nv* 为监视器表面法向量，*aMesh* 为监视器坐标矩阵，*J* 为等效表面电流，*M* 为等效表面磁流。该函数可用于二维和三维仿真。

根据等效原理，在远场区 $E^{ff}_r \equiv 0$，且 $E^{ff}$ 为：

$$
 \tag{1} \begin{cases}     
    E^{ff}_\theta= \frac{jke^{jkr}}{4\pi r}(\eta N_\theta + L_\phi) \\
    E^{ff}_\phi = \frac{jke^{jkr}}{4\pi r}(\eta N_\phi - L_\theta)
 \end{cases} 
$$

其中 $N$、$L$ 为辅助函数，定义为：

$$
 \tag{2} \begin{cases}     
    \vec{N}(\theta, \phi) = \oiint \vec{J_s}e^{-jkr'cos\psi}ds'\\
    \vec{L}(\theta, \phi) = \oiint \vec{M_s} e^{-jkr'cos \psi}ds'
 \end{cases} 
$$

其中 $J_s$、$M_s$ 为表面电流和表面磁流，定义为：
$$
 \tag{3} \begin{cases}     
    \vec{J_s}  = \hat{n}\times \vec{H_1}\\
    \vec{M_s}  =− \hat{n}\times \vec{E_1} 
 \end{cases} 
$$

其中 $\vec{E_1}$、$\vec{H_1}$ 来自监视器或用户自定义。

**参考文献**

C. A. Balanis, Antenna Theory and Design, 4th Edition. John Wiley & Sons , 2016.

**语法**

|代码|功能|
|:---|:---|
|`nearfield = farfieldeqlprepareneardata(myname,nlambda);`|返回来自名为 "myname" 的 FDTD 监视器或数据集的近场数据。结果以 `struct` 数据类型返回。|

上表中各参数的含义说明如下：

|名称|类型|默认值|描述|
|:---|:---|:---|:---|
|myname|string|-|用于计算远场的监视器名称。|
|myname|dataset|-|用于计算远场的数据集名称。|
|nlambda|number|1（可选）|所需波长点的索引。|

**另见**

[`farfieldeql`](farfieldeql-zh.md), [`farfieldeql2d`](farfieldeql2d-zh.md)
