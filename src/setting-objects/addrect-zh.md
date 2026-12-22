---
title: addrect
description: 介绍对象设置中 `addrect` 命令的用途、语法和示例。
keywords: addrect,Setting Objects,对象设置
businessId: Script-Commands_addrect
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addrect

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)
**描述**
向仿真环境中添加一个长方体（rectangle）结构。

**语法**
|代码|功能|
|:---|:---|
|`addrect;`|向仿真环境中添加一个长方体结构。|
|`addrect(x_pos, y_pos, z_pos);`|向仿真环境中添加一个指定中心位置为 *x_pos*、*y_pos* 和 *z_pos*（单位：m）的长方体结构。|

**示例**
以下脚本在指定位置创建一个具有指定尺寸和材料的长方体结构。

```msf
addrect;                          # add a rectangle to the simulation environment
set("name", "new_rectangle");     # set the name of rectangle

# set the dimension and center position of rectangle
set("x", 0);          # unit: m
set("x span", 6e-6);
set("y", 1e-6);
set("y span", 2e-6);
set("z", 0);
set("z span", 3e-6);

# set the material of rectangle
set("material", "Ag (Silver) - CRC");  
```

**另见**
[`set`](set-zh.md), [`add2drect`](add2drect-zh.md)
