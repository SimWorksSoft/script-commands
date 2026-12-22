---
title: grating
description: 介绍函数中 `grating` 命令的用途、语法和示例。
keywords: grating,Functions,函数
businessId: Script-Commands_grating
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# grating

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

返回给定仿真中透射功率分配到各物理光栅衍射级的比例。结果已归一化，使所有衍射级之和等于 1。若要将这些值转换为占光源功率的比例，需乘以监视器的透射率。

三维仿真：数据以 $N \times M \times P$ 矩阵返回，其中 $N$、$M$ 为光栅衍射级数，$P$ 为频率点数。

二维仿真：数据以 $N \times P$ 矩阵返回，其中 $N$ 为光栅衍射级数，$P$ 为频率点数。

**语法**

|代码|功能|
|:----------------------------------:|:----------------------------------:|
|`G=grating(myname,K,f_ind,index);`|返回名为 "myname" 的 FDFP 监视器中所有物理光栅衍射级的强度。|

上表中各参数的含义说明如下：

|名称|类型|默认值|描述|
|:----:|:----:|:----:|:----:|
|mname|string|-|FDFP 监视器的名称|
|K|vector|[0,0,0]|注入光源的布洛赫（Bloch）矢量|
|f_ind|vector|具有最多光栅衍射级数的频率点索引|所需频率点的索引，可以是单个数值或向量。|
|index|number|背景折射率|用于投影的材料折射率|

下表总结了不同监视器方向下坐标向量属性的含义：

|监视器方向|监视器表面法向|第一维|第二维|
|:----:|:----:|:----:|:----:|
|XY 平面|Z|x 轴|y 轴|
|XZ 平面|Y|x 轴|z 轴|
|YZ 平面|X|y 轴|z 轴|

**示例**

```msf
mname = "FDTD::trans";
K = [0,0,0];
f_index = 1;
[n,m] = gratingorder(mname,K,f_index);# grating order numbers
[~,u1,u2] = gratingu(mname,K,f_index);# grating unit vectors
G = grating(mname,K,f_index);         # power to each order (fraction of transmitted power)
T = real(getdata(mname,"T","T"));     # total power transmitted through monitor (fraction of source power)

figure;
image(n,m,G');
xlabel("n");
ylabel("m");
title("Grating order strength");

figure;
image(n,m,(G.*T(f_index))');
xlabel("n");
ylabel("m");
title("Grating strength normalized to source power");
```

结果：

![grating_result](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/User_function_grating_result.png)
![grating_result_normalized_to_source_power](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/User_function_grating_result_normalized_to_source_power.png)

**另见**

[`gratingvector`](gratingvector-zh.md), [`gratingpolar`](gratingpolar-zh.md), [`gratingorder`](gratingorder-zh.md), [`gratingu`](gratingu-zh.md), [`gratingperiod`](gratingperiod-zh.md), [`gratingordercount`](gratingordercount-zh.md)
