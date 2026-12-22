---
title: selectpartial
description: 介绍对象设置中 `selectpartial` 命令的用途、语法和示例。
keywords: selectpartial,Setting Objects,对象设置
businessId: Script-Commands_selectpartial
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# selectpartial

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA)

**描述**
选中名称中包含相同部分字符串的所有对象。

**语法**
| 代码 | 功能 |
| :--- | :--- |
| `selectpartial('partialname');` | 选中名称中包含 '*partialname*' 且不在任何组或求解器中的所有对象。 |
| `selectpartial('slovername::partialname');` | 选中位于指定求解器内且名称中包含 '*partialname*' 的所有对象。 |
| `selectpartial('partialgroupname::partialname');` | 选中所在组名包含 '*partialgroupname*' 且对象名称包含 '*partialname*' 的所有对象。 |

**示例**
选中所有二维结构并将它们移动到一个新组中。
```msf
addrect;      #name: Rectangle
add2drect;    #name: 2D Rectangle
add2dpoly;    #name: 2D Polygon
selectpartial('2D');        #select structures whose names include "2D"
addtogroup('NewGroup');     #group name: NewGroup
selectpartial('New::2D');   #the group name also can be partial
copy();   #both 2D Rectangle and 2D Polygon will be copied
```

**另见**
[`select`](select-zh.md), [`selectall`](selectall-zh.md)
