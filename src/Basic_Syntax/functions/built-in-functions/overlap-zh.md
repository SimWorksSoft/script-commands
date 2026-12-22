---
title: overlap
description: 介绍函数中 `overlap` 命令的用途、语法和示例。
keywords: overlap,Functions,函数
businessId: Script-Commands_overlap
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# overlap

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

`overlap` 函数用于计算两个模式之间的重叠积分，提供与 FDE 求解器中 Overlap 按钮相同的功能。除了在 FDE 中使用外，它还可用于比较从 FDTD 求解器的 FDFP 监视器中提取的场。该函数返回一个标量实数，表示由上述公式定义的归一化重叠积分的绝对值。

**语法**

|代码|功能|
|:---|:---|
|`ov = overlap(mode_1, mode_2);`|返回两个 `matrixdataset` 对象 _mode_1_ 和 _mode_2_ 之间的重叠积分。两者都必须包含 E（E_x、E_y、E_z）和 H（H_x、H_y、H_z）分量以及空间坐标。输出 _ov_ 为标量实数。|

**示例**

以下示例演示在运行 [SMF-28 Fiber Mode Calculation](https://www.simworks.net/en/case-detail/smf-28-fiber-mode-calculation) 案例后，如何计算前两个模式之间的重叠度。在调用 `overlap` 函数之前，先从数据集中提取模式场并转换为 `matrixdataset` 对象。

```msf
clear;
clc;

# Specify mode indices to compare
mode_1 = 1;
mode_2 = 2;

# Retrieve mode fields from the FDE solver
Mode_Fields = getdataset("FDE::mode", "Mode Fields");

# Extract E and H components for mode_1
Ex_1 = Mode_Fields.E{1}(:,:,:,mode_1,:);
Ey_1 = Mode_Fields.E{2}(:,:,:,mode_1,:);
Ez_1 = Mode_Fields.E{3}(:,:,:,mode_1,:);
Hx_1 = Mode_Fields.H{1}(:,:,:,mode_1,:);
Hy_1 = Mode_Fields.H{2}(:,:,:,mode_1,:);
Hz_1 = Mode_Fields.H{3}(:,:,:,mode_1,:);

# Create matrixdataset for mode_1
m1 = matrixdataset('m1');
m1.addparameter('x', Mode_Fields.x);
m1.addparameter('y', Mode_Fields.y);
m1.addparameter('z', Mode_Fields.z);
m1.addattribute('E', Ex_1, Ey_1, Ez_1);
m1.addattribute('H', Hx_1, Hy_1, Hz_1);

# Extract E and H components for mode_2
Ex_2 = Mode_Fields.E{1}(:,:,:,mode_2,:);
Ey_2 = Mode_Fields.E{2}(:,:,:,mode_2,:);
Ez_2 = Mode_Fields.E{3}(:,:,:,mode_2,:);
Hx_2 = Mode_Fields.H{1}(:,:,:,mode_2,:);
Hy_2 = Mode_Fields.H{2}(:,:,:,mode_2,:);
Hz_2 = Mode_Fields.H{3}(:,:,:,mode_2,:);

# Create matrixdataset for mode_2
m2 = matrixdataset('m2');
m2.addparameter('x', Mode_Fields.x);
m2.addparameter('y', Mode_Fields.y);
m2.addparameter('z', Mode_Fields.z);
m2.addattribute('E', Ex_2, Ey_2, Ez_2);
m2.addattribute('H', Hx_2, Hy_2, Hz_2);

# Compute overlap integral
ov = overlap(m1, m2);
```

结果：
```msf
ov=
    3.4782819e-07
```
