---
title: importnk2
description: 介绍对象设置中 `importnk2` 命令的用途、语法和示例。
keywords: importnk2,Setting Objects,对象设置
businessId: Script-Commands_importnk2
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# importnk2

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK)

**描述**

通过直接数组输入将折射率数据导入到当前选中的 (n,k) 材料结构中。

**语法**

| 代码 | 功能 |
| :--- | :--- |
| `importnk2(n, x, y, z);` | 从数组导入折射率数据。`n`：必需，折射率数组。对于三维结构，维度为 $N\times M\times P$（各向同性）或 $N\times M\times P\times 3$（各向异性）。`x`/`y`/`z`：必需，各坐标轴的坐标向量，其长度必须与 `n` 的对应维度一致（例如 `length(x) = N`），且坐标必须均匀分布。 |

**示例**

```msf
# Generate a volume of refractive index data
x = 1e-6 * linspace(-10, 10, 41);
y = 1e-6 * linspace(-10, 10, 41);
z = 1e-6 * linspace(-10, 10, 41); 

[X, Y, Z] = ndgrid(x, y, z);

n = zeros(length(x), length(y), length(z), 3); # matrix for all 3 directions, anisotropic

n(:, :, :, 1) = 1.5 + sin(2*pi.*X/6) + 0.1i.*cos(Y); # x component
n(:, :, :, 2) = 1.5 + 0.1i.*sin(2*pi.*X/6) + sin(Y); # y component
n(:, :, :, 3) = 1.5 + cos(2*pi.*Y/6) + 0.2i*sin(Y);  # z component

# Note: The structure must be selected before calling importnk2
addimportnk

importnk2(n,x,y,z);
```

**另见**
[`importnk`](importnk-zh.md)
