---
title: stackfield
description: 介绍函数中 `stackfield` 命令的用途、语法和示例。
keywords: stackfield,Functions,函数
businessId: Script-Commands_stackfield
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# stackfield

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

计算多层薄膜结构内部的电场和磁场分布。该函数同样基于传输矩阵法（TMM），并与 `stackrt` 共享相同的物理模型。函数返回沿厚度方向指定空间位置处的场值，可用于分析层状结构中的驻波图样、吸收分布和场增强效应。

**语法**

| 代码 | 功能 |
|:---|:---|
| `field = stackfield(n, d, f);` | 使用默认入射角 0° 和默认采样分辨率返回场分布。 |
| `field = stackfield(n, d, f, theta);` | 使用指定入射角和默认采样分辨率返回场分布。 |
| `field = stackfield(n, d, f, theta, res);` | 使用指定入射角和采样分辨率返回场分布。 |

上表中各参数的含义说明如下：

| 名称 | 类型 | 默认值 | 描述 |
|:---|:---|:---|:---|
| `n` | vector, matrix, or array |  | 各层折射率。对于各向同性非色散材料，`n` 为 Nlayers $\times$ 1 向量。对于各向同性色散材料，`n` 为 Nlayers $\times$ Nfreqs 矩阵，其中行对应膜层，列对应频率点。 |
| `d` | vector |  | 各层厚度，单位为米。第一个和最后一个元素应为 0，表示半无限入射介质和基底介质。 |
| `f` | vector |  | 频率向量，单位为 Hz。可定义为 $f = c / lambda$。 |
| `theta` | vector or scalar | 0 | 入射角，单位为度。 |
| `res` | scalar integer | 1000 | 有限内部膜堆内均匀采样的 z 位置点数，必须 $\geq$ 2。 |

输出 `field` 是一个数据集，包含以下结果：

| 输出 | 描述 |
|:---|:---|
| `field.x`, `field.y`, `field.z` | 空间参数。对于该一维膜堆模型，`x = 0` 且 `y = 0`；`z` 包含采样位置。 |
| `field.frequency`, `field.lambda`, `field.theta` | 频率、波长和入射角参数。 |
| `field.Es`, `field.Hs` | S 偏振电场和归一化磁场。$Hs = Z_0 \times H\_physical$，其中 $Z_0$ 为真空波阻抗。 |
| `field.Ep`, `field.Hp` | P 偏振电场和归一化磁场。 |

矢量属性 `field.Es`、`field.Hs`、`field.Ep` 和 `field.Hp` 的存储维度为 `[1, 1, Nz, Nfreqs, Ntheta, 3]`，各维度依次对应 `[x, y, z, frequency, theta, vector_component]`，其中 `vector_component` 1、2、3 分别表示 x、y、z 分量。

**示例**

```msf
clear;
clc;
c = 299792458;

n = [1; 1.5; 2.5; 1];
d = [0; 2.5e-6; 2.5e-6; 0];

Nfreqs = 100;
f = matrix(Nfreqs, 1);

for fi = 1:Nfreqs
    lambda_i = 400e-9 + (1000e-9 - 400e-9) * (fi-1) / (Nfreqs-1);
    f(fi, 1) = c / lambda_i;
end

theta = 30;
res = 500;

field = stackfield(n, d, f, theta, res);
visualize(field);
```

**另见**

[`stackrt`](stackrt-zh.md)
