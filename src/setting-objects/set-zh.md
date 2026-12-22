---
title: set
description: 介绍对象设置中 `set` 命令的用途、语法和示例。
keywords: set,Setting Objects,对象设置
businessId: Script-Commands_set
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# set

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
设置选中对象的属性。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `set` | 列出选中对象所有可修改的属性。 |
| `set('property_name', value);` | 将选中对象名为 *'property_name'* 的属性设为 *value*。 |
| `set('property_name', value, k);` | 当选中多个对象时，将第 *k* 个对象名为 *'property_name'* 的属性设为 *value*。对象按其在对象树中的位置排序，最上方选中对象的索引为 1，沿对象树向下索引依次递增。 |

**示例**

将选中对象的 `'x span'` 属性设为 `5e-6`（m）。
```msf
set('x span', 5e-6);    # unit: m
```

将选中对象的 `'name'` 属性设为 `'new_rectangle'`。
```msf
set('name', 'new_rectangle');
```
禁用选中对象的 `'base on source setting'` 选项。
```msf
set('base on source setting', 0);
```
使用矩阵设置选中多边形的顶点。
```msf
addpoly;        # add polygon structure
theta=linspace(0, 2*pi, 6);
theta=theta(1: 5);  
x=cos(theta)*1e-6;  # x (unit: m)
y=sin(theta)*1e-6;  # y (unit: m)
V=[x; y];        # vertices 

set('vertices', V);

```

**另见**
[`setnamed`](setnamed-zh.md), [`select`](select-zh.md), [`selectall`](selectall-zh.md)
