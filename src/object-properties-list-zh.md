---
title: 对象属性列表按对象分类
description: 汇总 get 返回、set 可写的全部对象属性。
keywords: 对象属性,属性列表,get,set,FDTD,FDFD,FDE,EME,RCWA,FDCharge,INTERCONNECT
businessId: Script-Commands_object-properties-list
language: zh-CN
sort:
published: true
date: 2026-12-17T01:50:00.000Z
tags: 脚本
editor: markdown
dateCreated: 2026-12-10T01:50:00.000Z
---

# 对象属性列表按对象分类

**汇总每个对象类型及 INTERCONNECT 元件调用 `get` 返回的全部属性名；`set` 接受相同的属性名（只读属性不可写入）。**

`get` 会按不区分大小写的字母顺序，以字符串列的形式返回当前选中对象的所有属性。

下表按对象类型分节，逐行列出了通过 `add*` 命令（以及 INTERCONNECT 中的 `addelement`）创建的各类对象在对象树中被选中时 `get` 返回的全部属性（括号内列出同义脚本别名，如 `x pos` (`x`)），并单独列出 `set` 支持的参数类型，以及调用该对象的 `set` 前需先设置的前置 Key。前置条件按对象分别列出，每行只列出该对象自身适用的条件；INTERCONNECT 元件未纳入核对，记为 `-`。

> **说明：**
> - 在 **FDCharge** 求解器下，所有基础几何结构（Structures）还会额外返回 4 个电学接触属性：`fixed type`、`fixed voltage`、`is electrical contact`、`transient voltage matrix`。
> - 对于随 `scene view type`（XY / ZY / ZX 视图）变化的几何属性（如 `x/y/z min/max/span`、`top/bottom x/y/z span`、`center x/y/z pos`、`center start/end x/y/z`），表中已补全各视图下的并集。
> - `Structure Group` 和 `Analysis Group` 还会动态包含通过 `addsetupvariable` / `addanalysisvariable` 添加的自定义变量。
> - 如需按属性 Key 字母顺序反查适用对象及 `set` 前置依赖条件，请参阅 [对象属性字母表](object-properties-alphabetical-zh.md)。

## Structures

### Polygon (`addpoly`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`vertices`|matrix|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Triangle (`addtriangle`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`vertices`|matrix|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Rectangle (`addrect`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Circle (`addcircle`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`detail`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`radius` (`outer radius (Ring)`)|number|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`span angle` (`theta span (Ring)`)|number|-|-|
|`start angle` (`theta start (Ring)`)|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Ellipse (`addellipse`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`detail`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`make ellipse`|number|-|-|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`radius` (`outer radius (Ring)`)|number|-|-|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|需先设置 `make ellipse` = `1`|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`span angle` (`theta span (Ring)`)|number|-|-|
|`start angle` (`theta start (Ring)`)|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Sector (`addsector`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`detail`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`make ellipse`|number|-|-|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`radius` (`outer radius (Ring)`)|number|-|-|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|需先设置 `make ellipse` = `1`|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`span angle` (`theta span (Ring)`)|number|-|-|
|`start angle` (`theta start (Ring)`)|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Circle Ring (`addcirclering`, `addring`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`detail`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`radius` (`outer radius (Ring)`)|number|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`span angle` (`theta span (Ring)`)|number|-|-|
|`start angle` (`theta start (Ring)`)|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`width`|number|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Ellipse Ring (`addellipsering`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`detail`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`make ellipse`|number|-|-|
|`make nonuniform widths`|number|-|-|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`radius` (`outer radius (Ring)`)|number|-|-|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|需先设置 `make ellipse` = `1`|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`span angle` (`theta span (Ring)`)|number|-|-|
|`start angle` (`theta start (Ring)`)|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`width`|number|-|-|
|`width 2`|number|-|需先设置 `make nonuniform widths` = `1`|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Sphere (`addsphere`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`detail`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`make ellipse`|number|-|-|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`radius` (`outer radius (Ring)`)|number|-|-|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|需先设置 `make ellipse` = `1`|
|`radius 3`|number|-|需先设置 `make ellipse` = `1`|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x pos` (`x`)|number|-|-|
|`y pos` (`y`)|number|-|-|
|`z pos` (`z`)|number|-|-|

### Pyramid (`addpyramid`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`bottom x span`|number|-|仅 `scene view type` 为 XY 或 ZX 时可用|
|`bottom y span`|number|-|仅 `scene view type` 为 XY 或 ZY 时可用|
|`bottom z span`|number|-|仅 `scene view type` 为 ZY 或 ZX 时可用|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`top x span`|number|-|仅 `scene view type` 为 XY 或 ZX 时可用|
|`top y span`|number|-|仅 `scene view type` 为 XY 或 ZY 时可用|
|`top z span`|number|-|仅 `scene view type` 为 ZY 或 ZX 时可用|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Cone (`addcone`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`bottom make ellipse`|number (0/1) or string|-|-|
|`bottom radius`|number|-|-|
|`bottom radius 2`|number|-|需先设置 `bottom make ellipse` = `1`|
|`detail`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`top make ellipse`|number (0/1) or string|-|-|
|`top radius`|number|-|-|
|`top radius 2`|number|-|需先设置 `top make ellipse` = `1`|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Linear Waveguide (`addlinearwaveguide`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`end width`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`start width`|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Arc Waveguide (`addarcwaveguide`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`detail`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`make ellipse`|number|-|-|
|`make nonuniform widths`|number|-|-|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`radius` (`outer radius (Ring)`)|number|-|-|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|需先设置 `make ellipse` = `1`|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`span angle` (`theta span (Ring)`)|number|-|-|
|`start angle` (`theta start (Ring)`)|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`width`|number|-|-|
|`width 2`|number|-|需先设置 `make nonuniform widths` = `1`|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Linear Taper (`addlineartaper`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`end width`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`start width`|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Sidewall Linear (`addsidewalllinear`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`bottom width` (`base width`)|number|-|-|
|`center end x`|number|-|仅 `scene view type` 为 XY 时可用|
|`center end y`|number|-|仅 `scene view type` 为 ZY 时可用|
|`center end z`|number|-|仅 `scene view type` 为 ZX 时可用|
|`center start x`|number|-|仅 `scene view type` 为 XY 时可用|
|`center start y`|number|-|仅 `scene view type` 为 ZY 时可用|
|`center start z`|number|-|仅 `scene view type` 为 ZX 时可用|
|`center x pos`|number|-|仅 `scene view type` 为 ZX 时可用|
|`center y pos`|number|-|仅 `scene view type` 为 XY 时可用|
|`center z pos`|number|-|仅 `scene view type` 为 ZY 时可用|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`sidewall angle` (`base angle`)|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Sidewall Arc (`addsidewallarc`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`bottom width` (`base width`)|number|-|-|
|`detail`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`radius` (`outer radius (Ring)`)|number|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`sidewall angle` (`base angle`)|number|-|-|
|`span angle` (`theta span (Ring)`)|number|-|-|
|`start angle` (`theta start (Ring)`)|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Sidewall Bezier (`addsidewallbezier`, `addwaveguide`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`bottom width` (`base width`)|number|-|-|
|`detail`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`poles of bezier curve` (`poles`)|matrix|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`sidewall angle` (`base angle`)|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Arc S-bend (`addarcsbend`, `addtaperedarcsbend`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`detail`|number|-|-|
|`end width`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`start width`|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Cosine S-bend (`addcosinesbend`, `addtaperedcosinesbend`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`detail`|number|-|-|
|`end width`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`start width`|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Sine S-bend (`addsinesbend`, `addtaperedsinesbend`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`detail`|number|-|-|
|`end width`|number|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`start width`|number|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Planar Solid (`addplanarsolid`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`facets`|matrix|-|需先设置 `vertices`|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`vertices`|matrix|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Photonic Crystal (`addphotoniccrystal`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`a`|number|-|-|
|`alpha`|number|-|-|
|`b`|number|-|-|
|`beta`|number|-|-|
|`c`|number|-|-|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`element type`|choice|`"polygon" (1), "rectangle" (2), "triangle" (3), "ellipse" (4), "circle" (5), "sector" (6), "sphere" (7), "linear waveguide" (8), "linear taper" (9), "circle ring" (10), "ellipse ring" (11), "arc waveguide" (12), "pyramid" (13), "cone" (14), "sidewall linear" (15), "sidewall arc" (16), "sidewall bezier" (17), "equation" (18), "2d polygon" (19), "2d rectangle" (20)`|-|
|`gamma`|number|-|-|
|`lattice type`|choice|`"square lattice" (1), "hexagonal lattice" (2), "custom lattice" (3)`|-|
|`name`|string|-|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x pos` (`x`)|number|-|-|
|`y pos` (`y`)|number|-|-|
|`z pos` (`z`)|number|-|-|

### Equation (`addequation`, `addcustom`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`create 3d geometry by`|choice|`"extrusion" (0), "revolution" (1)`|-|
|`detail`|number|-|-|
|`equation 1`|string|-|-|
|`equation 2`|string|-|需先设置 `create 3d geometry by` = `"extrusion"` 且 `make nonsymmetric` = `1`|
|`equation length units`|choice|`"centimeter(cm)" / "cm" (1), "meter(m)" / "m" (2), "microns(um)" / "um" (3), "millimeter(mm)" / "mm" (4), "nanometers(nm)" / "nm" (5)`|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`make nonsymmetric`|number|-|需先设置 `create 3d geometry by` = `"extrusion"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Import (`addimportnk`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`data offset in yee cell`|number (0/1) or string|-|-|
|`data x points`|read-only|-|只读（由导入的 nk 数据决定）|
|`data y points`|read-only|-|只读（由导入的 nk 数据决定）|
|`data z points`|read-only|-|只读（由导入的 nk 数据决定）|
|`dx`|number (Mesh) / read-only (Import)|-|只读（由导入的 nk 数据决定）|
|`dy`|number (Mesh) / read-only (Import)|-|只读（由导入的 nk 数据决定）|
|`dz`|number (Mesh) / read-only (Import)|-|只读（由导入的 nk 数据决定）|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|仅未导入 nk 数据时可用（导入后只读）|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`not uniform scaling`|number (0/1) or string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x scale`|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y scale`|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z scale`|number|-|-|
|`z span`|number|-|-|

### Surface (`addsurface`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`coefficients`|matrix|-|需先设置 `polynomial` = `1`|
|`conic`|number|-|-|
|`conic constant`|number|-|需先设置 `conic` = `1`|
|`custom`|number|-|-|
|`detail`|number|-|-|
|`equation`|string|-|需先设置 `custom` = `1`|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`material position`|choice|`"below surface" (1), "above surface" (2)`|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`orientation`|choice|`"s vs x,y" (1), "s vs x,z" (2), "s vs y,z" (3)`|-|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`polynomial`|number|-|-|
|`radius of curvature`|number|-|需先设置 `conic` = `1`|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`set undefined terms to`|choice|`"zero" (1), "maximum" (2)`|-|
|`surface units`|choice|`"meter(m)" / "m" (1), "microns(um)" / "um" (2), "nanometers(nm)" / "nm" (3)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`u0`|number|-|-|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`v0`|number|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|
|`zero plane`|choice|`"lower edge" (1), "upper edge" (2)`|-|

### 2D Rectangle (`add2drect`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`c`|number|-|-|
|`current flow direction`|choice|`"x", "y", "z"`|-|
|`enable c`|number (0/1)|-|-|
|`enable l`|number (0/1)|-|-|
|`enable r`|number (0/1)|-|-|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|只读（2D Rectangle 不支持设置）|
|`l`|number|-|-|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`r`|number|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|仅 `scene view type` 为 XY 或 ZX 时可用|
|`x min`|number|-|仅 `scene view type` 为 XY 或 ZX 时可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `scene view type` 为 XY 或 ZX 时可用|
|`y max`|number|-|仅 `scene view type` 为 XY 或 ZY 时可用|
|`y min`|number|-|仅 `scene view type` 为 XY 或 ZY 时可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `scene view type` 为 XY 或 ZY 时可用|
|`z max`|number|-|仅 `scene view type` 为 ZY 或 ZX 时可用|
|`z min`|number|-|仅 `scene view type` 为 ZY 或 ZX 时可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `scene view type` 为 ZY 或 ZX 时可用|

### 2D Polygon (`add2dpolygon`, `add2dpoly`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|只读（2D Polygon 不支持设置）|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`scene view type`|read-only|-|只读（由创建时的视图平面决定）|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`vertices`|matrix|-|-|
|`x pos` (`x`)|number|-|-|
|`y pos` (`y`)|number|-|-|
|`z pos` (`z`)|number|-|-|

### General / BRep

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`index`|read-only|-|需先设置 `material` = `"<custom defined dielectric>"`|
|`material`|string|-|-|
|`mesh order`|number|-|需先设置 `override mesh order` = `1`|
|`name`|string|-|-|
|`opacity` (`alpha`)|number|-|需先设置 `override default transparency` = `1`|
|`override default transparency` (`override color opacity from material database`)|number|-|-|
|`override mesh order`|number (0/1) or string|-|-|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

## Groups

### Group (`addgroup`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`name`|string|-|-|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x pos` (`x`)|number|-|-|
|`y pos` (`y`)|number|-|-|
|`z pos` (`z`)|number|-|-|

### Structure Group (`addstructuregroup`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|需先设置 `first rotation axis` != `"none"`|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`name`|string|-|-|
|`second rotation` (`rotation 2`)|number|-|需先设置 `second rotation axis` != `"none"`|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`setup script` (`script`)|string|-|-|
|`third rotation` (`rotation 3`)|number|-|需先设置 `third rotation axis` != `"none"`|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|-|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x pos` (`x`)|number|-|-|
|`y pos` (`y`)|number|-|-|
|`z pos` (`z`)|number|-|-|

### Assembly Group (`addassemblygroup`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`mapping`|matrix|-|-|
|`name`|string|-|-|
|`parameters`|string list|-|-|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x pos` (`x`)|number|-|-|
|`y pos` (`y`)|number|-|-|
|`z pos` (`z`)|number|-|-|

### Analysis Group (`addanalysisgroup`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`analysis script`|string|-|-|
|`name`|string|-|-|
|`setup script` (`script`)|string|-|-|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x pos` (`x`)|number|-|-|
|`y pos` (`y`)|number|-|-|
|`z pos` (`z`)|number|-|-|

## Solvers and mesh

### FDTD (3D) (`addfdtd`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|-|
|`2d`|number (0/1) or string|-|-|
|`3d`|number (0/1) or string|-|-|
|`accuracy level`|number|-|需先设置 `mesh type` = `"auto nonuniform"`|
|`auto scale pml parameters`|number (0/1) or string|-|-|
|`auto shutoff maximum threshold`|number|-|需先设置 `numerical divergence` = `1`|
|`auto shutoff ratio`|number|-|需先设置 `early shutoff` = `1`|
|`background index`|number|-|需先设置 `background material` = `"<custom defined dielectric>"`|
|`background material`|string|-|-|
|`bloch kx`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"` 且 `using source angle` = `0`|
|`bloch ky`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"` 且 `using source angle` = `0`|
|`bloch kz`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"` 且 `using source angle` = `0`|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`dimension`|choice|`"2d" (0), "3d" (1), "2.5d" (25)`|-|
|`dt`|read-only|-|只读（由网格与 `stability factor` 自动计算）|
|`early shutoff`|number|-|-|
|`extend structure through pml`|number (0/1) or string|-|-|
|`force symmetric x mesh`|number (0/1) or string|-|-|
|`force symmetric y mesh`|number (0/1) or string|-|-|
|`force symmetric z mesh`|number (0/1) or string|-|-|
|`mesh cells per wavelength at x`|number|-|需先设置 `mesh type` = `"semi-auto nonuniform"` 且 `mesh x definition type` = `"mesh cells per wavelength"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh cells per wavelength at y`|number|-|需先设置 `mesh type` = `"semi-auto nonuniform"` 且 `mesh y definition type` = `"mesh cells per wavelength"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh cells per wavelength at z`|number|-|需先设置 `mesh type` = `"semi-auto nonuniform"` 且 `mesh z definition type` = `"mesh cells per wavelength"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh central wavelength`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh dx`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh x definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh dy`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh y definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh dz`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh z definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh grading factor x`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh x definition type` != `"number of mesh cells"`|
|`mesh grading factor y`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh y definition type` != `"number of mesh cells"`|
|`mesh grading factor z`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh z definition type` != `"number of mesh cells"`|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|-|
|`mesh refinement subcells`|number|-|-|
|`mesh type`|choice|`"auto nonuniform" (1), "semi-auto nonuniform" (2), "uniform" (3)`|-|
|`mesh wavelength maximum`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh wavelength minimum`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh wavelength span`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|-|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|-|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|-|
|`min mesh size`|number|-|-|
|`name`|string|-|只读|
|`number of mesh cells cells x`|number|-|需先设置 `mesh x definition type` = `"number of mesh cells"`|
|`number of mesh cells cells y`|number|-|需先设置 `mesh y definition type` = `"number of mesh cells"`|
|`number of mesh cells cells z`|number|-|需先设置 `mesh z definition type` = `"number of mesh cells"`|
|`numerical divergence`|number|-|-|
|`override bandwidth for mesh generation`|number (0/1) or string|-|-|
|`per time steps`|number|-|-|
|`pml alpha`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml alpha polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml cells x`|number|-|需先设置 `boundary conditions x min` 或 `boundary conditions x max` = `"PML"`|
|`pml cells y`|number|-|需先设置 `boundary conditions y min` 或 `boundary conditions y max` = `"PML"`|
|`pml cells z`|number|-|需先设置 `boundary conditions z min` 或 `boundary conditions z max` = `"PML"`|
|`pml kappa`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|-|
|`pml sigma`|number|-|需先设置 `pml profile type` = `"custom"`|
|`polarization`|choice|`"te" (1), "tm" (2)`|需先设置 `dimension` != `"3d"`|
|`real-time display of slice fields`|number (0/1) or string|-|-|
|`sample time`|number|-|需先设置 `real-time display of slice fields` = `1` 且 `sample type` = `"time"`|
|`sample time steps`|number|-|需先设置 `real-time display of slice fields` = `1`|
|`sample time steps match auto shutoff`|number (0/1) or string|-|需先设置 `real-time display of slice fields` = `1`|
|`sample type`|choice|`"step" (1), "time" (2)`|需先设置 `real-time display of slice fields` = `1`|
|`save thransient fields sample time`|number (0/1) or string|-|-|
|`set simulation bandwidth`|number (0/1) or string|-|-|
|`simulation central wavelength`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`simulation time`|number|-|-|
|`simulation wavelength maximum`|number|-|需先设置 `set simulation bandwidth` = `1`|
|`simulation wavelength minimum`|number|-|需先设置 `set simulation bandwidth` = `1`|
|`simulation wavelength span`|number|-|需先设置 `set simulation bandwidth` = `1`|
|`snap pec to yee cell boundary`|number (0/1) or string|-|-|
|`solver spatial type`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3)`|需先设置 `dimension` != `"3d"`|
|`stability factor`|number|-|-|
|`type`|read-only|-|只读|
|`use complex field fdtd`|number (0/1) or string|-|-|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|-|
|`using source angle`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"`|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### FDTD (2D) (`addfdtd`, `set('dimension','2d')`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|-|
|`2d`|number (0/1) or string|-|-|
|`3d`|number (0/1) or string|-|-|
|`accuracy level`|number|-|需先设置 `mesh type` = `"auto nonuniform"`|
|`auto scale pml parameters`|number (0/1) or string|-|-|
|`auto shutoff maximum threshold`|number|-|需先设置 `numerical divergence` = `1`|
|`auto shutoff ratio`|number|-|需先设置 `early shutoff` = `1`|
|`background index`|number|-|需先设置 `background material` = `"<custom defined dielectric>"`|
|`background material`|string|-|-|
|`bloch kx`|number|-|需先设置 `solver spatial type` != `"2d x normal"` 且至少一个有效边界条件设为 `"Bloch"` 且 `using source angle` = `0`|
|`bloch ky`|number|-|需先设置 `solver spatial type` != `"2d y normal"` 且至少一个有效边界条件设为 `"Bloch"` 且 `using source angle` = `0`|
|`bloch kz`|number|-|需先设置 `solver spatial type` != `"2d z normal"` 且至少一个有效边界条件设为 `"Bloch"` 且 `using source angle` = `0`|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d x normal"`|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d x normal"`|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d y normal"`|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d y normal"`|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d z normal"`|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d z normal"`|
|`dimension`|choice|`"2d" (0), "3d" (1), "2.5d" (25)`|-|
|`dt`|read-only|-|只读（由网格与 `stability factor` 自动计算）|
|`early shutoff`|number|-|-|
|`extend structure through pml`|number (0/1) or string|-|-|
|`force symmetric x mesh`|number (0/1) or string|-|需先设置 `solver spatial type` != `"2d x normal"`|
|`force symmetric y mesh`|number (0/1) or string|-|需先设置 `solver spatial type` != `"2d y normal"`|
|`force symmetric z mesh`|number (0/1) or string|-|需先设置 `solver spatial type` != `"2d z normal"`|
|`mesh cells per wavelength at x`|number|-|需先设置 `solver spatial type` != `"2d x normal"` 且 `mesh type` = `"semi-auto nonuniform"` 且 `mesh x definition type` = `"mesh cells per wavelength"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh cells per wavelength at y`|number|-|需先设置 `solver spatial type` != `"2d y normal"` 且 `mesh type` = `"semi-auto nonuniform"` 且 `mesh y definition type` = `"mesh cells per wavelength"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh cells per wavelength at z`|number|-|需先设置 `solver spatial type` != `"2d z normal"` 且 `mesh type` = `"semi-auto nonuniform"` 且 `mesh z definition type` = `"mesh cells per wavelength"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh central wavelength`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh dx`|number|-|需先设置 `solver spatial type` != `"2d x normal"` 且 `mesh type` != `"auto nonuniform"` 且 `mesh x definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh dy`|number|-|需先设置 `solver spatial type` != `"2d y normal"` 且 `mesh type` != `"auto nonuniform"` 且 `mesh y definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh dz`|number|-|需先设置 `solver spatial type` != `"2d z normal"` 且 `mesh type` != `"auto nonuniform"` 且 `mesh z definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh grading factor x`|number|-|需先设置 `solver spatial type` != `"2d x normal"` 且 `mesh type` != `"auto nonuniform"` 且 `mesh x definition type` != `"number of mesh cells"`|
|`mesh grading factor y`|number|-|需先设置 `solver spatial type` != `"2d y normal"` 且 `mesh type` != `"auto nonuniform"` 且 `mesh y definition type` != `"number of mesh cells"`|
|`mesh grading factor z`|number|-|需先设置 `solver spatial type` != `"2d z normal"` 且 `mesh type` != `"auto nonuniform"` 且 `mesh z definition type` != `"number of mesh cells"`|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|-|
|`mesh refinement subcells`|number|-|-|
|`mesh type`|choice|`"auto nonuniform" (1), "semi-auto nonuniform" (2), "uniform" (3)`|-|
|`mesh wavelength maximum`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh wavelength minimum`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh wavelength span`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|需先设置 `solver spatial type` != `"2d x normal"`|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|需先设置 `solver spatial type` != `"2d y normal"`|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|需先设置 `solver spatial type` != `"2d z normal"`|
|`min mesh size`|number|-|-|
|`name`|string|-|只读|
|`number of mesh cells cells x`|number|-|需先设置 `solver spatial type` != `"2d x normal"` 且 `mesh x definition type` = `"number of mesh cells"`|
|`number of mesh cells cells y`|number|-|需先设置 `solver spatial type` != `"2d y normal"` 且 `mesh y definition type` = `"number of mesh cells"`|
|`number of mesh cells cells z`|number|-|需先设置 `solver spatial type` != `"2d z normal"` 且 `mesh z definition type` = `"number of mesh cells"`|
|`numerical divergence`|number|-|-|
|`override bandwidth for mesh generation`|number (0/1) or string|-|-|
|`per time steps`|number|-|-|
|`pml alpha`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml alpha polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml cells x`|number|-|需先设置 `solver spatial type` != `"2d x normal"` 且 `boundary conditions x min` 或 `boundary conditions x max` = `"PML"`|
|`pml cells y`|number|-|需先设置 `solver spatial type` != `"2d y normal"` 且 `boundary conditions y min` 或 `boundary conditions y max` = `"PML"`|
|`pml cells z`|number|-|需先设置 `solver spatial type` != `"2d z normal"` 且 `boundary conditions z min` 或 `boundary conditions z max` = `"PML"`|
|`pml kappa`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|-|
|`pml sigma`|number|-|需先设置 `pml profile type` = `"custom"`|
|`polarization`|choice|`"te" (1), "tm" (2)`|需先设置 `dimension` != `"3d"`|
|`real-time display of slice fields`|number (0/1) or string|-|-|
|`sample time`|number|-|需先设置 `real-time display of slice fields` = `1` 且 `sample type` = `"time"`|
|`sample time steps`|number|-|需先设置 `real-time display of slice fields` = `1`|
|`sample time steps match auto shutoff`|number (0/1) or string|-|需先设置 `real-time display of slice fields` = `1`|
|`sample type`|choice|`"step" (1), "time" (2)`|需先设置 `real-time display of slice fields` = `1`|
|`save thransient fields sample time`|number (0/1) or string|-|-|
|`set simulation bandwidth`|number (0/1) or string|-|-|
|`simulation central wavelength`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`simulation time`|number|-|-|
|`simulation wavelength maximum`|number|-|需先设置 `set simulation bandwidth` = `1`|
|`simulation wavelength minimum`|number|-|需先设置 `set simulation bandwidth` = `1`|
|`simulation wavelength span`|number|-|需先设置 `set simulation bandwidth` = `1`|
|`snap pec to yee cell boundary`|number (0/1) or string|-|-|
|`solver spatial type`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3)`|需先设置 `dimension` != `"3d"`|
|`stability factor`|number|-|-|
|`te`|number (0/1) or string|-|需先设置 `dimension` != `"3d"`|
|`tm`|number (0/1) or string|-|需先设置 `dimension` != `"3d"`|
|`type`|read-only|-|只读|
|`use complex field fdtd`|number (0/1) or string|-|-|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|-|
|`using source angle`|number|-|需先将至少一个有效边界条件设为 `"Bloch"`|
|`x max`|number|-|需先设置 `solver spatial type` != `"2d x normal"`|
|`x min`|number|-|需先设置 `solver spatial type` != `"2d x normal"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `solver spatial type` != `"2d x normal"`|
|`y max`|number|-|需先设置 `solver spatial type` != `"2d y normal"`|
|`y min`|number|-|需先设置 `solver spatial type` != `"2d y normal"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `solver spatial type` != `"2d y normal"`|
|`z max`|number|-|需先设置 `solver spatial type` != `"2d z normal"`|
|`z min`|number|-|需先设置 `solver spatial type` != `"2d z normal"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `solver spatial type` != `"2d z normal"`|

### FDTD (2.5D) (`addfdtd`, `set('dimension','2.5d')`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|-|
|`2d`|number (0/1) or string|-|-|
|`3d`|number (0/1) or string|-|-|
|`accuracy level`|number|-|需先设置 `mesh type` = `"auto nonuniform"`|
|`auto scale pml parameters`|number (0/1) or string|-|-|
|`auto shutoff maximum threshold`|number|-|需先设置 `numerical divergence` = `1`|
|`auto shutoff ratio`|number|-|需先设置 `early shutoff` = `1`|
|`background index`|number|-|需先设置 `background material` = `"<custom defined dielectric>"`|
|`background material`|string|-|-|
|`bloch kx`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"` 且 `using source angle` = `0`|
|`bloch ky`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"` 且 `using source angle` = `0`|
|`bloch kz`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"` 且 `using source angle` = `0`|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`broad bandwidth`|number (0/1) or string|-|需先设置 `dimension` = `"2.5d"`|
|`dimension`|choice|`"2d" (0), "3d" (1), "2.5d" (25)`|-|
|`dt`|read-only|-|只读（由网格与 `stability factor` 自动计算）|
|`early shutoff`|number|-|-|
|`extend structure through pml`|number (0/1) or string|-|-|
|`force symmetric x mesh`|number (0/1) or string|-|-|
|`force symmetric y mesh`|number (0/1) or string|-|-|
|`force symmetric z mesh`|number (0/1) or string|-|-|
|`incident mode`|number|-|需先设置 `dimension` = `"2.5d"`|
|`max coefficients`|number|-|需先设置 `dimension` = `"2.5d"` 且 `broad bandwidth` = `1`|
|`mesh cells per wavelength at x`|number|-|需先设置 `mesh type` = `"semi-auto nonuniform"` 且 `mesh x definition type` = `"mesh cells per wavelength"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh cells per wavelength at y`|number|-|需先设置 `mesh type` = `"semi-auto nonuniform"` 且 `mesh y definition type` = `"mesh cells per wavelength"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh cells per wavelength at z`|number|-|需先设置 `mesh type` = `"semi-auto nonuniform"` 且 `mesh z definition type` = `"mesh cells per wavelength"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh central wavelength`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh dx`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh x definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh dy`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh y definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh dz`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh z definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh grading factor x`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh x definition type` != `"number of mesh cells"`|
|`mesh grading factor y`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh y definition type` != `"number of mesh cells"`|
|`mesh grading factor z`|number|-|需先设置 `mesh type` != `"auto nonuniform"` 且 `mesh z definition type` != `"number of mesh cells"`|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|-|
|`mesh refinement subcells`|number|-|-|
|`mesh type`|choice|`"auto nonuniform" (1), "semi-auto nonuniform" (2), "uniform" (3)`|-|
|`mesh wavelength maximum`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh wavelength minimum`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh wavelength span`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|-|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|-|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|-|
|`min mesh size`|number|-|-|
|`name`|string|-|只读|
|`narrow bandwidth`|number (0/1) or string|-|需先设置 `dimension` = `"2.5d"`|
|`number of mesh cells cells x`|number|-|需先设置 `mesh x definition type` = `"number of mesh cells"`|
|`number of mesh cells cells y`|number|-|需先设置 `mesh y definition type` = `"number of mesh cells"`|
|`number of mesh cells cells z`|number|-|需先设置 `mesh z definition type` = `"number of mesh cells"`|
|`number of samples`|number|-|需先设置 `dimension` = `"2.5d"` 且 `broad bandwidth` = `1`|
|`numerical divergence`|number|-|-|
|`override bandwidth for mesh generation`|number (0/1) or string|-|-|
|`per time steps`|number|-|-|
|`pml alpha`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml alpha polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml cells x`|number|-|需先设置 `boundary conditions x min` 或 `boundary conditions x max` = `"PML"`|
|`pml cells y`|number|-|需先设置 `boundary conditions y min` 或 `boundary conditions y max` = `"PML"`|
|`pml cells z`|number|-|需先设置 `boundary conditions z min` 或 `boundary conditions z max` = `"PML"`|
|`pml kappa`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|-|
|`pml sigma`|number|-|需先设置 `pml profile type` = `"custom"`|
|`polarization`|choice|`"te" (1), "tm" (2)`|需先设置 `dimension` != `"3d"`|
|`real-time display of slice fields`|number (0/1) or string|-|-|
|`sample time`|number|-|需先设置 `real-time display of slice fields` = `1` 且 `sample type` = `"time"`|
|`sample time steps`|number|-|需先设置 `real-time display of slice fields` = `1`|
|`sample time steps match auto shutoff`|number (0/1) or string|-|需先设置 `real-time display of slice fields` = `1`|
|`sample type`|choice|`"step" (1), "time" (2)`|需先设置 `real-time display of slice fields` = `1`|
|`save thransient fields sample time`|number (0/1) or string|-|-|
|`set simulation bandwidth`|number (0/1) or string|-|-|
|`set slab mode wavelength`|number (0/1) or string|-|需先设置 `dimension` = `"2.5d"`|
|`simulation central wavelength`|number|-|需先设置 `override bandwidth for mesh generation` = `1`|
|`simulation time`|number|-|-|
|`simulation wavelength maximum`|number|-|需先设置 `set simulation bandwidth` = `1`|
|`simulation wavelength minimum`|number|-|需先设置 `set simulation bandwidth` = `1`|
|`simulation wavelength span`|number|-|需先设置 `set simulation bandwidth` = `1`|
|`slab mode wavelength`|number|-|需先设置 `dimension` = `"2.5d"` 且 `set slab mode wavelength` = `1`|
|`slab mode wavelength span`|number|-|需先设置 `dimension` = `"2.5d"` 且 `set slab mode wavelength` = `1`|
|`slab x pos`|number|-|需先设置 `dimension` = `"2.5d"`|
|`slab y pos`|number|-|需先设置 `dimension` = `"2.5d"`|
|`slab z pos`|number|-|需先设置 `dimension` = `"2.5d"`|
|`snap pec to yee cell boundary`|number (0/1) or string|-|-|
|`solver spatial type`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3)`|需先设置 `dimension` != `"3d"`|
|`stability factor`|number|-|-|
|`te`|number (0/1) or string|-|需先设置 `dimension` != `"3d"`|
|`test position`|matrix|-|需先设置 `dimension` = `"2.5d"`|
|`tm`|number (0/1) or string|-|需先设置 `dimension` != `"3d"`|
|`tolerance`|number|-|需先设置 `dimension` = `"2.5d"` 且 `broad bandwidth` = `1`|
|`total modes`|number|-|需先设置 `dimension` = `"2.5d"`|
|`type`|read-only|-|只读|
|`use complex field fdtd`|number (0/1) or string|-|-|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|-|
|`using source angle`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"`|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### FDFD (2D) (`addfdfd`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|-|
|`2d`|number (0/1) or string|-|-|
|`3d`|number (0/1) or string|-|只读（FDFD 不支持 3D）|
|`analystic material sampling type`|choice|`"analytic model" (1), "fit model" (2)`|-|
|`auto scale pml parameters`|number (0/1) or string|-|-|
|`background index`|number|-|需先设置 `background material` = `"<custom defined dielectric>"`|
|`background material`|string|-|-|
|`bloch kx`|number|-|需先设置 `solver spatial type` != `"2d x normal"` 且至少一个有效边界条件设为 `"Bloch"` 且 `using source angle` = `0`|
|`bloch ky`|number|-|需先设置 `solver spatial type` != `"2d y normal"` 且至少一个有效边界条件设为 `"Bloch"` 且 `using source angle` = `0`|
|`bloch kz`|number|-|需先设置 `solver spatial type` != `"2d z normal"` 且至少一个有效边界条件设为 `"Bloch"` 且 `using source angle` = `0`|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d x normal"`|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d x normal"`|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d y normal"`|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d y normal"`|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d z normal"`|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|需先设置 `solver spatial type` != `"2d z normal"`|
|`dimension`|choice|`"2d" (0), "2.5d" (25)`|-|
|`extend structure through pml`|number (0/1) or string|-|-|
|`fit central frequency`|number|-|-|
|`fit central wavelength`|number|-|-|
|`fit frequency maximum`|number|-|-|
|`fit frequency minimum`|number|-|-|
|`fit frequency span`|number|-|-|
|`fit wavelength maximum`|number|-|-|
|`fit wavelength minimum`|number|-|-|
|`fit wavelength span`|number|-|-|
|`force symmetric x mesh`|number (0/1) or string|-|需先设置 `solver spatial type` != `"2d x normal"`|
|`force symmetric y mesh`|number (0/1) or string|-|需先设置 `solver spatial type` != `"2d y normal"`|
|`force symmetric z mesh`|number (0/1) or string|-|需先设置 `solver spatial type` != `"2d z normal"`|
|`frequency`|number|-|-|
|`mesh dx`|number|-|需先设置 `solver spatial type` != `"2d x normal"` 且 `mesh x definition type` = `"mesh size"`|
|`mesh dy`|number|-|需先设置 `solver spatial type` != `"2d y normal"` 且 `mesh y definition type` = `"mesh size"`|
|`mesh dz`|number|-|需先设置 `solver spatial type` != `"2d z normal"` 且 `mesh z definition type` = `"mesh size"`|
|`mesh grading factor x`|number|-|需先设置 `solver spatial type` != `"2d x normal"`|
|`mesh grading factor y`|number|-|需先设置 `solver spatial type` != `"2d y normal"`|
|`mesh grading factor z`|number|-|需先设置 `solver spatial type` != `"2d z normal"`|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|-|
|`mesh refinement subcells`|number|-|-|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|需先设置 `solver spatial type` != `"2d x normal"`|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|需先设置 `solver spatial type` != `"2d y normal"`|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|需先设置 `solver spatial type` != `"2d z normal"`|
|`min mesh size`|number|-|-|
|`name`|string|-|只读|
|`number of mesh cells cells x`|number|-|需先设置 `solver spatial type` != `"2d x normal"` 且 `mesh x definition type` = `"number of mesh cells"`|
|`number of mesh cells cells y`|number|-|需先设置 `solver spatial type` != `"2d y normal"` 且 `mesh y definition type` = `"number of mesh cells"`|
|`number of mesh cells cells z`|number|-|需先设置 `solver spatial type` != `"2d z normal"` 且 `mesh z definition type` = `"number of mesh cells"`|
|`pml alpha`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml alpha polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml cells x`|number|-|需先设置 `solver spatial type` != `"2d x normal"` 且 `boundary conditions x min` 或 `boundary conditions x max` = `"PML"`|
|`pml cells y`|number|-|需先设置 `solver spatial type` != `"2d y normal"` 且 `boundary conditions y min` 或 `boundary conditions y max` = `"PML"`|
|`pml cells z`|number|-|需先设置 `solver spatial type` != `"2d z normal"` 且 `boundary conditions z min` 或 `boundary conditions z max` = `"PML"`|
|`pml kappa`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|-|
|`pml sigma`|number|-|需先设置 `pml profile type` = `"custom"`|
|`polarization`|choice|`"te" (1), "tm" (2)`|-|
|`sampled material sampling type`|choice|`"linear interpolation" (1), "fit model" (2)`|-|
|`solver spatial type`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3)`|-|
|`te`|number (0/1) or string|-|-|
|`tm`|number (0/1) or string|-|-|
|`type`|read-only|-|只读|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|-|
|`using source angle`|number|-|需先将至少一个有效边界条件设为 `"Bloch"`|
|`wavelength`|number|-|-|
|`x max`|number|-|需先设置 `solver spatial type` != `"2d x normal"`|
|`x min`|number|-|需先设置 `solver spatial type` != `"2d x normal"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `solver spatial type` != `"2d x normal"`|
|`y max`|number|-|需先设置 `solver spatial type` != `"2d y normal"`|
|`y min`|number|-|需先设置 `solver spatial type` != `"2d y normal"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `solver spatial type` != `"2d y normal"`|
|`z max`|number|-|需先设置 `solver spatial type` != `"2d z normal"`|
|`z min`|number|-|需先设置 `solver spatial type` != `"2d z normal"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `solver spatial type` != `"2d z normal"`|

### FDFD (2.5D) (`addfdfd`, `set('dimension','2.5d')`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|-|
|`2d`|number (0/1) or string|-|-|
|`3d`|number (0/1) or string|-|只读（FDFD 不支持 3D）|
|`analystic material sampling type`|choice|`"analytic model" (1), "fit model" (2)`|-|
|`auto scale pml parameters`|number (0/1) or string|-|-|
|`background index`|number|-|需先设置 `background material` = `"<custom defined dielectric>"`|
|`background material`|string|-|-|
|`bloch kx`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"` 且 `using source angle` = `0`|
|`bloch ky`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"` 且 `using source angle` = `0`|
|`bloch kz`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"` 且 `using source angle` = `0`|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|-|
|`broad bandwidth`|number (0/1) or string|-|需先设置 `dimension` = `"2.5d"`|
|`dimension`|choice|`"2d" (0), "2.5d" (25)`|-|
|`extend structure through pml`|number (0/1) or string|-|-|
|`fit central frequency`|number|-|-|
|`fit central wavelength`|number|-|-|
|`fit frequency maximum`|number|-|-|
|`fit frequency minimum`|number|-|-|
|`fit frequency span`|number|-|-|
|`fit wavelength maximum`|number|-|-|
|`fit wavelength minimum`|number|-|-|
|`fit wavelength span`|number|-|-|
|`force symmetric x mesh`|number (0/1) or string|-|-|
|`force symmetric y mesh`|number (0/1) or string|-|-|
|`force symmetric z mesh`|number (0/1) or string|-|-|
|`frequency`|number|-|-|
|`incident mode`|number|-|需先设置 `dimension` = `"2.5d"`|
|`max coefficients`|number|-|需先设置 `dimension` = `"2.5d"` 且 `broad bandwidth` = `1`|
|`mesh dx`|number|-|需先设置 `mesh x definition type` = `"mesh size"`|
|`mesh dy`|number|-|需先设置 `mesh y definition type` = `"mesh size"`|
|`mesh dz`|number|-|需先设置 `mesh z definition type` = `"mesh size"`|
|`mesh grading factor x`|number|-|-|
|`mesh grading factor y`|number|-|-|
|`mesh grading factor z`|number|-|-|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|-|
|`mesh refinement subcells`|number|-|-|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|-|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|-|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|-|
|`min mesh size`|number|-|-|
|`name`|string|-|只读|
|`narrow bandwidth`|number (0/1) or string|-|需先设置 `dimension` = `"2.5d"`|
|`number of mesh cells cells x`|number|-|需先设置 `mesh x definition type` = `"number of mesh cells"`|
|`number of mesh cells cells y`|number|-|需先设置 `mesh y definition type` = `"number of mesh cells"`|
|`number of mesh cells cells z`|number|-|需先设置 `mesh z definition type` = `"number of mesh cells"`|
|`number of samples`|number|-|需先设置 `dimension` = `"2.5d"` 且 `broad bandwidth` = `1`|
|`pml alpha`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml alpha polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml cells x`|number|-|需先设置 `boundary conditions x min` 或 `boundary conditions x max` = `"PML"`|
|`pml cells y`|number|-|需先设置 `boundary conditions y min` 或 `boundary conditions y max` = `"PML"`|
|`pml cells z`|number|-|需先设置 `boundary conditions z min` 或 `boundary conditions z max` = `"PML"`|
|`pml kappa`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|-|
|`pml sigma`|number|-|需先设置 `pml profile type` = `"custom"`|
|`polarization`|choice|`"te" (1), "tm" (2)`|-|
|`sampled material sampling type`|choice|`"linear interpolation" (1), "fit model" (2)`|-|
|`set slab mode wavelength`|number (0/1) or string|-|需先设置 `dimension` = `"2.5d"`|
|`slab mode wavelength`|number|-|需先设置 `dimension` = `"2.5d"` 且 `set slab mode wavelength` = `1`|
|`slab mode wavelength span`|number|-|需先设置 `dimension` = `"2.5d"` 且 `set slab mode wavelength` = `1`|
|`slab x pos`|number|-|需先设置 `dimension` = `"2.5d"`|
|`slab y pos`|number|-|需先设置 `dimension` = `"2.5d"`|
|`slab z pos`|number|-|需先设置 `dimension` = `"2.5d"`|
|`solver spatial type`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3)`|-|
|`te`|number (0/1) or string|-|-|
|`test position`|matrix|-|需先设置 `dimension` = `"2.5d"`|
|`tm`|number (0/1) or string|-|-|
|`tolerance`|number|-|需先设置 `dimension` = `"2.5d"` 且 `broad bandwidth` = `1`|
|`total modes`|number|-|需先设置 `dimension` = `"2.5d"`|
|`type`|read-only|-|只读|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|-|
|`using source angle`|number|-|需先将至少一个边界条件（`boundary conditions x/y/z min/max`）设为 `"Bloch"`|
|`wavelength`|number|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### FDE (`addfde`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`add material gain to maximum tolerance gain`|number (0/1) or string|-|需先设置 `correct backward propagating modes` = `1`|
|`analysis type`|choice|`"model analysis" (1), "frequency sweep analysis" (2)`|仅在 Run/Analysis 布局（非 Design 布局）时可用|
|`analystic material sampling type`|choice|`"analytic model" (1), "fit model" (2)`|-|
|`auto scale pml parameters`|number (0/1) or string|-|-|
|`automatically remove pml modes`|number (0/1) or string|-|-|
|`background index`|number|-|需先设置 `background material` = `"<custom defined dielectric>"`|
|`background material`|string|-|-|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|-|
|`calculate characteristic impedance`|number (0/1) or string|-|只读（当前版本暂不可写）|
|`calculate group index`|number (0/1) or string|-|-|
|`center x`|number|-|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"circular"`|
|`center y`|number|-|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"circular"`|
|`correct backward propagating modes`|number (0/1) or string|-|-|
|`correct backward propagating modes when pml is present`|number (0/1) or string|-|需先设置 `correct backward propagating modes` = `1`|
|`extend structure through pml`|number (0/1) or string|-|-|
|`fit central frequency`|number|-|-|
|`fit central wavelength`|number|-|-|
|`fit frequency maximum`|number|-|-|
|`fit frequency minimum`|number|-|-|
|`fit frequency span`|number|-|-|
|`fit wavelength maximum`|number|-|-|
|`fit wavelength minimum`|number|-|-|
|`fit wavelength span`|number|-|-|
|`force symmetric x mesh`|number (0/1) or string|-|-|
|`force symmetric y mesh`|number (0/1) or string|-|-|
|`force symmetric z mesh`|number (0/1) or string|-|-|
|`fractional wavelength offset for dispersion`|number|-|-|
|`integration shape`|choice|`"rectangular" (1), "circular" (2)`|需先设置 `calculate characteristic impedance` = `1`（设为 `"circular"` 时还要求 `solver spatial type` 为 2D 平面而非 Linear）|
|`maximum tolerance gain`|number|-|需先设置 `correct backward propagating modes` = `1`|
|`mesh dx`|number|-|需先设置 `mesh x definition type` = `"mesh size"`|
|`mesh dy`|number|-|需先设置 `mesh y definition type` = `"mesh size"`|
|`mesh dz`|number|-|需先设置 `mesh z definition type` = `"mesh size"`|
|`mesh grading factor x`|number|-|-|
|`mesh grading factor y`|number|-|-|
|`mesh grading factor z`|number|-|-|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|-|
|`mesh refinement subcells`|number|-|-|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|-|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|-|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|-|
|`min mesh size`|number|-|-|
|`name`|string|-|只读|
|`number of mesh cells cells x`|number|-|需先设置 `mesh x definition type` = `"number of mesh cells"`|
|`number of mesh cells cells y`|number|-|需先设置 `mesh y definition type` = `"number of mesh cells"`|
|`number of mesh cells cells z`|number|-|需先设置 `mesh z definition type` = `"number of mesh cells"`|
|`pml alpha`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml alpha polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml cells x`|number|-|需先设置 `boundary conditions x min` 或 `boundary conditions x max` = `"PML"`|
|`pml cells y`|number|-|需先设置 `boundary conditions y min` 或 `boundary conditions y max` = `"PML"`|
|`pml cells z`|number|-|需先设置 `boundary conditions z min` 或 `boundary conditions z max` = `"PML"`|
|`pml kappa`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|-|
|`pml sigma`|number|-|需先设置 `pml profile type` = `"custom"`|
|`polarization`|choice|`"te" (1), "tm" (2)`|-|
|`radius` (`outer radius (Ring)`)|number|-|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"circular"`|
|`sampled material sampling type`|choice|`"linear interpolation" (1), "fit model" (2)`|-|
|`solver spatial type`|choice|`"linear x:y prop" (1), "linear x:z prop" (2), "linear y:x prop" (3), "linear y:z prop" (4), "linear z:x prop" (5), "linear z:y prop" (6), "2d x normal" (7), "2d y normal" (8), "2d z normal" (9)`|-|
|`threshold for pml mode removal`|number|-|-|
|`type`|read-only|-|只读|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`x1`|number|-|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"` 且 `solver spatial type` 包含 X 轴（非 `"2d x normal"` 及非 `linear y:*` / `linear z:*`）|
|`x2`|number|-|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"` 且 `solver spatial type` 包含 X 轴（非 `"2d x normal"` 及非 `linear y:*` / `linear z:*`）|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`y1`|number|-|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"` 且 `solver spatial type` 包含 Y 轴（非 `"2d y normal"` 及非 `linear x:*` / `linear z:*`）|
|`y2`|number|-|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"` 且 `solver spatial type` 包含 Y 轴（非 `"2d y normal"` 及非 `linear x:*` / `linear z:*`）|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|
|`z1`|number|-|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"` 且 `solver spatial type` 包含 Z 轴（非 `"2d z normal"` 及非 `linear x:*` / `linear y:*`）|
|`z2`|number|-|需先设置 `calculate characteristic impedance` = `1` 且 `integration shape` = `"rectangular"` 且 `solver spatial type` 包含 Z 轴（非 `"2d z normal"` 及非 `linear x:*` / `linear y:*`）|

### EME (`addeme`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`add material gain to maximum tolerance gain`|number (0/1) or string|-|需先设置 `correct backward propagating modes` = `1`|
|`allow custom fde settings`|number (0/1) or string|-|-|
|`analystic material sampling type`|choice|`"analytic model" (1), "fit model" (2)`|-|
|`auto scale pml parameters`|number (0/1) or string|-|-|
|`automatically remove pml modes`|number (0/1) or string|-|-|
|`background index`|number|-|需先设置 `background material` = `"<custom defined dielectric>"`|
|`background material`|string|-|-|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|仅 `solver spatial type` 为 `"2d xy plane: y prop"`、`"2d zx plane: z prop"`、`"3d: y prop"` 或 `"3d: z prop"`（X 轴有效且非传播轴）时可用|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|仅 `solver spatial type` 为 `"2d xy plane: y prop"`、`"2d zx plane: z prop"`、`"3d: y prop"` 或 `"3d: z prop"`（X 轴有效且非传播轴）时可用|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|仅 `solver spatial type` 为 `"2d xy plane: x prop"`、`"2d yz plane: z prop"`、`"3d: x prop"` 或 `"3d: z prop"`（Y 轴有效且非传播轴）时可用|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|仅 `solver spatial type` 为 `"2d xy plane: x prop"`、`"2d yz plane: z prop"`、`"3d: x prop"` 或 `"3d: z prop"`（Y 轴有效且非传播轴）时可用|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|仅 `solver spatial type` 为 `"2d yz plane: y prop"`、`"2d zx plane: x prop"`、`"3d: y prop"` 或 `"3d: x prop"`（Z 轴有效且非传播轴）时可用|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|仅 `solver spatial type` 为 `"2d yz plane: y prop"`、`"2d zx plane: x prop"`、`"3d: y prop"` 或 `"3d: x prop"`（Z 轴有效且非传播轴）时可用|
|`calculate group index`|number (0/1) or string|-|-|
|`cells`|array|-|-|
|`central wavelength`|number|-|-|
|`correct backward propagating modes`|number (0/1) or string|-|-|
|`correct backward propagating modes when pml is present`|number (0/1) or string|-|需先设置 `correct backward propagating modes` = `1`|
|`display cells`|number (0/1) or string|-|-|
|`end cell group`|array|-|-|
|`energy conservation`|choice|`"none" (1), "make passive" (2), "conserve energy" (3)`|-|
|`extend structure through pml`|number (0/1) or string|-|-|
|`fit central frequency`|number|-|-|
|`fit central wavelength`|number|-|-|
|`fit frequency maximum`|number|-|-|
|`fit frequency minimum`|number|-|-|
|`fit frequency span`|number|-|-|
|`fit wavelength maximum`|number|-|-|
|`fit wavelength minimum`|number|-|-|
|`fit wavelength span`|number|-|-|
|`force symmetric x mesh`|number (0/1) or string|-|仅 `solver spatial type` 非 YZ 2D 平面（X 轴有效）时可用|
|`force symmetric y mesh`|number (0/1) or string|-|仅 `solver spatial type` 非 ZX 2D 平面（Y 轴有效）时可用|
|`force symmetric z mesh`|number (0/1) or string|-|仅 `solver spatial type` 非 XY 2D 平面（Z 轴有效）时可用|
|`fractional wavelength offset for dispersion`|number|-|-|
|`group spans`|array|-|-|
|`maximum tolerance gain`|number|-|需先设置 `correct backward propagating modes` = `1`|
|`mesh dx`|number|-|需先设置 `mesh x definition type` = `"mesh size"` 且 `solver spatial type` 中 X 轴有效且非传播轴|
|`mesh dy`|number|-|需先设置 `mesh y definition type` = `"mesh size"` 且 `solver spatial type` 中 Y 轴有效且非传播轴|
|`mesh dz`|number|-|需先设置 `mesh z definition type` = `"mesh size"` 且 `solver spatial type` 中 Z 轴有效且非传播轴|
|`mesh grading factor x`|number|-|仅 `solver spatial type` 中 X 轴有效且非传播轴时可用|
|`mesh grading factor y`|number|-|仅 `solver spatial type` 中 Y 轴有效且非传播轴时可用|
|`mesh grading factor z`|number|-|仅 `solver spatial type` 中 Z 轴有效且非传播轴时可用|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|-|
|`mesh refinement subcells`|number|-|-|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|仅 `solver spatial type` 中 X 轴有效且非传播轴时可用|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|仅 `solver spatial type` 中 Y 轴有效且非传播轴时可用|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|仅 `solver spatial type` 中 Z 轴有效且非传播轴时可用|
|`min mesh size`|number|-|-|
|`modes`|array|-|-|
|`name`|string|-|只读|
|`number of cell groups`|number|-|-|
|`number of mesh cells cells x`|number|-|需先设置 `mesh x definition type` = `"number of mesh cells"` 且 `solver spatial type` 中 X 轴有效且非传播轴|
|`number of mesh cells cells y`|number|-|需先设置 `mesh y definition type` = `"number of mesh cells"` 且 `solver spatial type` 中 Y 轴有效且非传播轴|
|`number of mesh cells cells z`|number|-|需先设置 `mesh z definition type` = `"number of mesh cells"` 且 `solver spatial type` 中 Z 轴有效且非传播轴|
|`number of modes`|number|-|-|
|`number of periodic groups`|number|-|-|
|`periods`|array|-|-|
|`pml alpha`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml alpha polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml cells x`|number|-|需先设置 `boundary conditions x min` 或 `boundary conditions x max` = `"PML"` 且 `solver spatial type` 中 X 轴有效且非传播轴|
|`pml cells y`|number|-|需先设置 `boundary conditions y min` 或 `boundary conditions y max` = `"PML"` 且 `solver spatial type` 中 Y 轴有效且非传播轴|
|`pml cells z`|number|-|需先设置 `boundary conditions z min` 或 `boundary conditions z max` = `"PML"` 且 `solver spatial type` 中 Z 轴有效且非传播轴|
|`pml kappa`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml polynomial`|number|-|需先设置 `pml profile type` = `"custom"`|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|-|
|`pml sigma`|number|-|需先设置 `pml profile type` = `"custom"`|
|`polarization`|choice|`"te" (1), "tm" (2)`|-|
|`sampled material sampling type`|choice|`"linear interpolation" (1), "fit model" (2)`|-|
|`solver spatial type`|choice|`"2d xy plane: x prop" (1), "2d xy plane: y prop" (2), "2d yz plane: y prop" (3), "2d yz plane: z prop" (4), "2d zx plane: z prop" (5), "2d zx plane: x prop" (6), "3d: x prop" (7), "3d: y prop" (8), "3d: z prop" (9)`|-|
|`start`|read-only|-|只读|
|`start cell group`|array|-|-|
|`stop`|read-only|-|只读|
|`te`|number (0/1) or string|-|仅 `solver spatial type` 为 2D 平面时可用|
|`threshold for pml mode removal`|number|-|仅 FDE 求解器可设置；EME 中只读|
|`tm`|number (0/1) or string|-|仅 `solver spatial type` 为 2D 平面时可用|
|`tolerance 1`|number|-|-|
|`tolerance 2`|number|-|-|
|`tolerance 3`|number|-|-|
|`type`|read-only|-|只读|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|-|
|`x max`|number|-|仅 `solver spatial type` 中 X 轴有效且非传播轴时可用|
|`x min`|number|-|仅 `solver spatial type` 非 YZ 2D 平面（X 轴有效）时可用|
|`x pos` (`x`)|number|-|仅 `solver spatial type` 非 X 方向传播时可用|
|`x span`|number|-|仅 `solver spatial type` 中 X 轴有效且非传播轴时可用|
|`y max`|number|-|仅 `solver spatial type` 中 Y 轴有效且非传播轴时可用|
|`y min`|number|-|仅 `solver spatial type` 非 ZX 2D 平面（Y 轴有效）时可用|
|`y pos` (`y`)|number|-|仅 `solver spatial type` 非 Y 方向传播时可用|
|`y span`|number|-|仅 `solver spatial type` 中 Y 轴有效且非传播轴时可用|
|`z max`|number|-|仅 `solver spatial type` 中 Z 轴有效且非传播轴时可用|
|`z min`|number|-|仅 `solver spatial type` 非 XY 2D 平面（Z 轴有效）时可用|
|`z pos` (`z`)|number|-|仅 `solver spatial type` 非 Z 方向传播时可用|
|`z span`|number|-|仅 `solver spatial type` 中 Z 轴有效且非传播轴时可用|

### RCWA (`addrcwa`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`angle phi`|number|-|-|
|`angle theta`|number|-|-|
|`background index`|number|-|需先设置 `background material` = `"<custom defined dielectric>"`|
|`background material`|string|-|-|
|`central frequency`|number|-|-|
|`central wavelength`|number|-|-|
|`effective simulation region max`|read-only|-|只读|
|`effective simulation region span`|read-only|-|只读|
|`fit analytic materials`|number (0/1) or string|-|需先设置 `fit materials with multi-coefficient model` = `1`|
|`fit materials with multi-coefficient model`|number (0/1) or string|-|-|
|`fit sampled materials`|number (0/1) or string|-|需先设置 `fit materials with multi-coefficient model` = `1`|
|`frequency span`|number|-|-|
|`incident angle`|choice|`"single" (1), "table" (2), "range" (3)`|-|
|`incident angle table`|matrix|-|-|
|`interface absolute positions`|array|-|-|
|`interface position`|choice|`"absolute" (1), "reference" (2)`|-|
|`interface reference positions`|array|-|-|
|`k vectors domain`|choice|`"circular" (1), "rectangular" (2)`|-|
|`lattice vector angle`|number|-|-|
|`layer repetition`|choice|`"none" / "no repetition" (1), "multiple" (2), "thickness" (3)`|-|
|`layer repetition end interface`|array|-|-|
|`layer repetition multiple`|array|-|-|
|`layer repetition start interface`|array|-|-|
|`layer repetition thickness`|array|-|-|
|`materials central frequency`|number|-|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials central wavelength`|number|-|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials frequency maximum`|number|-|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials frequency minimum`|number|-|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials frequency span`|number|-|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials wavelength maximum`|number|-|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials wavelength minimum`|number|-|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`materials wavelength span`|number|-|需先设置 `fit materials with multi-coefficient model` = `1` 且 `override materials frequency range` = `1`|
|`max number k vectors`|number|-|-|
|`max number ku`|number|-|需先设置 `k vectors domain` = `"rectangular"` 且当前 `propagation axis` 与 `simulation region` 对应的 u 轴有效|
|`max number kv`|number|-|需先设置 `k vectors domain` = `"rectangular"` 且当前 `propagation axis` 与 `simulation region` 对应的 v 轴有效|
|`maximum frequency`|number|-|-|
|`maximum phi`|number|-|-|
|`maximum theta`|number|-|-|
|`maximum wavelength`|number|-|-|
|`mesh dx`|number|-|需先设置 `simulation region` != `"2d x normal"` 且 `mesh x definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh dy`|number|-|需先设置 `simulation region` != `"2d y normal"` 且 `mesh y definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh dz`|number|-|需先设置 `simulation region` != `"2d z normal"` 且 `mesh z definition type` = `"mesh size"` 或 `"mesh size and mesh cells per wavelength"`|
|`mesh grading factor x`|number|-|需先设置 `simulation region` != `"2d x normal"` 且 `mesh x definition type` != `"number of mesh cells"`|
|`mesh grading factor y`|number|-|需先设置 `simulation region` != `"2d y normal"` 且 `mesh y definition type` != `"number of mesh cells"`|
|`mesh grading factor z`|number|-|需先设置 `simulation region` != `"2d z normal"` 且 `mesh z definition type` != `"number of mesh cells"`|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|-|
|`mesh type`|choice|`"auto" (1), "custom" (2)`|-|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|需先设置 `simulation region` != `"2d x normal"`|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|需先设置 `simulation region` != `"2d y normal"`|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|需先设置 `simulation region` != `"2d z normal"`|
|`min mesh size`|number|-|-|
|`minimum frequency`|number|-|-|
|`minimum phi`|number|-|-|
|`minimum theta`|number|-|-|
|`minimum wavelength`|number|-|-|
|`name`|string|-|只读|
|`number of mesh cells cells x`|number|-|需先设置 `simulation region` != `"2d x normal"` 且 `mesh x definition type` = `"number of mesh cells"`|
|`number of mesh cells cells y`|number|-|需先设置 `simulation region` != `"2d y normal"` 且 `mesh y definition type` = `"number of mesh cells"`|
|`number of mesh cells cells z`|number|-|需先设置 `simulation region` != `"2d z normal"` 且 `mesh z definition type` = `"number of mesh cells"`|
|`override materials frequency range`|number (0/1) or string|-|需先设置 `fit materials with multi-coefficient model` = `1`|
|`phi points`|number|-|-|
|`propagation axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`propagation direction`|choice|`"forward" (1), "backward" (2), "both" (3)`|-|
|`report field amplitudes`|number (0/1) or string|-|-|
|`report grating characterization`|number (0/1) or string|-|-|
|`report grating orders`|number (0/1) or string|-|-|
|`report grating power`|number (0/1) or string|-|-|
|`report index`|number (0/1) or string|-|-|
|`report mode amplitudes`|read-only|-|只读（当前版本暂不可写）|
|`report tangent vector field`|read-only|-|只读（当前版本暂不可写）|
|`simulation region`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3), "3d" (4)`|设为 2D 平面时法向不能与 `propagation axis` 相同|
|`theta points`|number|-|-|
|`theta spacing`|choice|`"linear" (1), "cosine" (2)`|-|
|`type`|read-only|-|只读|
|`use li factorization`|number (0/1) or string|-|仅 `simulation region` != `"3d"` 时可用|
|`use tangent vector field`|read-only|-|只读（当前版本暂不可写）|
|`use wavelength spacing`|number (0/1) or string|-|-|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|-|
|`wavelength span`|number|-|-|
|`x max`|number|-|需先设置 `simulation region` != `"2d x normal"`|
|`x min`|number|-|需先设置 `simulation region` != `"2d x normal"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `simulation region` != `"2d x normal"`|
|`y max`|number|-|需先设置 `simulation region` != `"2d y normal"`|
|`y min`|number|-|需先设置 `simulation region` != `"2d y normal"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `simulation region` != `"2d y normal"`|
|`z max`|number|-|需先设置 `simulation region` != `"2d z normal"`|
|`z min`|number|-|需先设置 `simulation region` != `"2d z normal"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `simulation region` != `"2d z normal"`|

### FDCharge (`addfdcharge`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`background index`|number|-|需先设置 `background material` = `"<custom defined dielectric>"`|
|`background material`|string|-|-|
|`dimension`|choice|`"2d x normal" (0), "2d y normal" (1), "2d z normal" (2)`|-|
|`error control`|number|-|-|
|`iteration limit`|number|-|-|
|`mesh dx`|number|-|需先设置 `mesh x definition type` = `"mesh size"`|
|`mesh dy`|number|-|需先设置 `mesh y definition type` = `"mesh size"`|
|`mesh dz`|number|-|需先设置 `mesh z definition type` = `"mesh size"`|
|`mesh grading factor x`|number|-|-|
|`mesh grading factor y`|number|-|-|
|`mesh grading factor z`|number|-|-|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|-|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|-|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|-|
|`min mesh size`|number|-|-|
|`name`|string|-|只读|
|`norm length`|number|-|-|
|`number of mesh cells cells x`|number|-|需先设置 `mesh x definition type` = `"number of mesh cells"`|
|`number of mesh cells cells y`|number|-|需先设置 `mesh y definition type` = `"number of mesh cells"`|
|`number of mesh cells cells z`|number|-|需先设置 `mesh z definition type` = `"number of mesh cells"`|
|`shutter toff`|number|-|需先设置 `solver mode` = `"transient"`（即 != `"dc"`）|
|`shutter ton`|number|-|需先设置 `solver mode` = `"transient"`（即 != `"dc"`）|
|`shutter tslew`|number|-|需先设置 `solver mode` = `"transient"`（即 != `"dc"`）|
|`shuttermode`|choice|`"on" (1), "step on" (2), "step off" (3), "pulse on" (4), "pulse off" (5)`|-|
|`solver dimension`|choice|`0 (Point), 1 (LinearX), 2 (LinearY), 3 (LinearZ), 4 (2DXNormal), 5 (2DYNormal), 6 (2DZNormal), 7 (3D)`|-|
|`solver mode`|choice|`"steady state" / "dc" (0), "transient" (1)`|-|
|`temperature`|number|-|-|
|`timestep`|number|-|需先设置 `solver mode` = `"transient"`（即 != `"dc"`）|
|`totaltime`|number|-|需先设置 `solver mode` = `"transient"`（即 != `"dc"`）|
|`type`|read-only|-|只读|
|`wavelength`|number|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Mesh (`addmesh`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`buffer`|number|-|需先设置 `geometry type` = `"base on a structure"`|
|`customized mesh type`|choice|`"maximum mesh size" (0), "equivalent index" (1, FDTD/RCWA), "mesh multiplier" (1, FDE/EME/FDFD/FDCharge)`|-|
|`dx`|number (Mesh) / read-only (Import)|-|需先设置 `customized mesh type` = `"maximum mesh size"` 且 `override x-axis mesh` = `1`|
|`dy`|number (Mesh) / read-only (Import)|-|需先设置 `customized mesh type` = `"maximum mesh size"` 且 `override y-axis mesh` = `1`|
|`dz`|number (Mesh) / read-only (Import)|-|需先设置 `customized mesh type` = `"maximum mesh size"` 且 `override z-axis mesh` = `1`|
|`equivalent index x`|number|-|需先设置 `customized mesh type` = `"equivalent index"` 且 `override x-axis mesh` = `1`（仅 FDTD / RCWA 求解器可用）|
|`equivalent index y`|number|-|需先设置 `customized mesh type` = `"equivalent index"` 且 `override y-axis mesh` = `1`（仅 FDTD / RCWA 求解器可用）|
|`equivalent index z`|number|-|需先设置 `customized mesh type` = `"equivalent index"` 且 `override z-axis mesh` = `1`（仅 FDTD / RCWA 求解器可用）|
|`geometry type`|choice|`"directly defined" (0), "base on a structure" (1)`|-|
|`mesh multiplier x`|number|-|需先设置 `customized mesh type` = `"mesh multiplier"` 且 `override x-axis mesh` = `1`（仅 FDE / EME / FDFD / FDCharge 求解器可用）|
|`mesh multiplier y`|number|-|需先设置 `customized mesh type` = `"mesh multiplier"` 且 `override y-axis mesh` = `1`（仅 FDE / EME / FDFD / FDCharge 求解器可用）|
|`mesh multiplier z`|number|-|需先设置 `customized mesh type` = `"mesh multiplier"` 且 `override z-axis mesh` = `1`（仅 FDE / EME / FDFD / FDCharge 求解器可用）|
|`name`|string|-|-|
|`override x-axis mesh`|number|-|-|
|`override y-axis mesh`|number|-|-|
|`override z-axis mesh`|number|-|-|
|`structure`|string|-|需先设置 `geometry type` = `"base on a structure"`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

## Sources

### DipoleSource, 3D solver (`adddipole`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`dipole type`|choice|`"electric" (1), "magnetic" (2)`|-|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`phase shift`|number|-|-|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|-|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|只读（偶极子光源）|
|`x min`|number|-|只读（偶极子光源）|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|只读（偶极子光源）|
|`y max`|number|-|只读（偶极子光源）|
|`y min`|number|-|只读（偶极子光源）|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|只读（偶极子光源）|
|`z max`|number|-|只读（偶极子光源）|
|`z min`|number|-|只读（偶极子光源）|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|只读（偶极子光源）|

### DipoleSource, 2D or 2.5D solver (`adddipole`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`dipole type`|choice|`"electric" (1), "magnetic" (2)`|-|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`phase shift`|number|-|-|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|只读（偶极子光源）|
|`x min`|number|-|只读（偶极子光源）|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|只读（偶极子光源）|
|`y max`|number|-|只读（偶极子光源）|
|`y min`|number|-|只读（偶极子光源）|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|只读（偶极子光源）|
|`z max`|number|-|只读（偶极子光源）|
|`z min`|number|-|只读（偶极子光源）|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|只读（偶极子光源）|

### PlaneSource, 3D solver (`addplane`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`elliptically orientation angle`|number|-|需先设置 `global polarization` = `1` 且 `polarization type` = `"Left Elliptically"` 或 `"Right Elliptically"`|
|`elliptically u`|number|-|需先设置 `global polarization` = `1` 且 `polarization type` = `"Left Elliptically"` 或 `"Right Elliptically"`|
|`elliptically v`|number|-|需先设置 `global polarization` = `1` 且 `polarization type` = `"Left Elliptically"` 或 `"Right Elliptically"`|
|`frequency points`|number|-|需先设置 `multi-frequency field` = `1`|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`global polarization`|number (0/1) or string|-|-|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|需先设置 `global polarization` = `1` 且 `polarization type` = `"Linearly"`|
|`local polarization`|number (0/1) or string|-|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`multi-frequency field`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`order 1`|number|-|需先设置 `local polarization` = `1` 且 `polarization type` = `"Radially"`、`"Azimuthally"` 或 `"Vortex"`|
|`order 2`|number|-|需先设置 `local polarization` = `1` 且 `polarization type` = `"Radially"`、`"Azimuthally"` 或 `"Vortex"`|
|`phase shift`|number|-|-|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|-|
|`polarization type`|choice|`Global: "Linearly" (1), "Left Circularly" (2), "Right Circularly" (3), "Left Elliptically" (4), "Right Elliptically" (5); Local: "Radially" (1), "Azimuthally" (2), "Vortex" (3), "Random" (4)`|仅 `global polarization` = `1`（设置全局偏振类型）或 `local polarization` = `1`（设置局部偏振类型）时可用|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`user's polarization`|number (0/1) or string|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|需先设置 `incident axis` != `"x"`|
|`x min`|number|-|需先设置 `incident axis` != `"x"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `incident axis` != `"x"`|
|`y max`|number|-|需先设置 `incident axis` != `"y"`|
|`y min`|number|-|需先设置 `incident axis` != `"y"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `incident axis` != `"y"`|
|`z max`|number|-|需先设置 `incident axis` != `"z"`|
|`z min`|number|-|需先设置 `incident axis` != `"z"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `incident axis` != `"z"`|

### PlaneSource, 2D or 2.5D solver (`addplane`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`frequency points`|number|-|需先设置 `multi-frequency field` = `1`|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`multi-frequency field`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`phase shift`|number|-|-|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|需先设置 `incident axis` != `"x"`|
|`x min`|number|-|需先设置 `incident axis` != `"x"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `incident axis` != `"x"`|
|`y max`|number|-|需先设置 `incident axis` != `"y"`|
|`y min`|number|-|需先设置 `incident axis` != `"y"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `incident axis` != `"y"`|
|`z max`|number|-|需先设置 `incident axis` != `"z"`|
|`z min`|number|-|需先设置 `incident axis` != `"z"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `incident axis` != `"z"`|

### TFSFSource, 3D solver (`addtfsf`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`phase shift`|number|-|-|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|-|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### TFSFSource, 2D or 2.5D solver (`addtfsf`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|只读（仅 3D 求解器中可用）|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`phase shift`|number|-|-|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### ModeSource, 3D solver (`addmodesource`, `addmode`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|-|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`automatically remove pml modes`|number (0/1) or string|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|需先设置 `bent waveguide` = `1`|
|`bend location x`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`（或 `1`）|
|`bend location y`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`（或 `1`）|
|`bend location z`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`（或 `1`）|
|`bend orientation`|number|-|需先设置 `bent waveguide` = `1`|
|`bend radius`|number|-|需先设置 `bent waveguide` = `1`|
|`bend waveguide width`|number|-|需先设置 `bent waveguide` = `1`|
|`bent waveguide`|number (0/1) or string|-|-|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`frequency points`|number|-|需先设置 `multi-frequency field` = `1`|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`guess value`|number|-|需先设置 `use max refractive index` = `0`|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`incident mode`|number|-|-|
|`material sampling type`|number (0/1) or string|-|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|-|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`multi-frequency field`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`number of trial modes`|number|-|-|
|`phase shift`|number|-|-|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|-|
|`pml cells x1` (`pml cells x min`)|number|-|-|
|`pml cells x2` (`pml cells x max`)|number|-|-|
|`pml cells y1` (`pml cells y min`)|number|-|-|
|`pml cells y2` (`pml cells y max`)|number|-|-|
|`pml cells z1` (`pml cells z min`)|number|-|-|
|`pml cells z2` (`pml cells z max`)|number|-|-|
|`pml kappa`|number|-|需先设置 `advanced pml settings` != `0`|
|`pml polynomial`|number|-|需先设置 `advanced pml settings` != `0`|
|`pml sigma`|number|-|需先设置 `advanced pml settings` != `0`|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`rotation offset`|number|-|-|
|`threshold for pml mode removal`|number|-|需先设置 `automatically remove pml modes` = `1`|
|`total mode`|number|-|-|
|`type`|read-only|-|只读|
|`use max refractive index`|number (0/1) or string|-|-|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|需先设置 `incident axis` != `"x"`|
|`x min`|number|-|需先设置 `incident axis` != `"x"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `incident axis` != `"x"`|
|`y max`|number|-|需先设置 `incident axis` != `"y"`|
|`y min`|number|-|需先设置 `incident axis` != `"y"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `incident axis` != `"y"`|
|`z max`|number|-|需先设置 `incident axis` != `"z"`|
|`z min`|number|-|需先设置 `incident axis` != `"z"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `incident axis` != `"z"`|

### ModeSource, 2D or 2.5D solver (`addmodesource`, `addmode`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|-|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`automatically remove pml modes`|number (0/1) or string|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|需先设置 `bent waveguide` = `1`|
|`bend location x`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`（或 `1`）|
|`bend location y`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`（或 `1`）|
|`bend location z`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`（或 `1`）|
|`bend orientation`|number|-|需先设置 `bent waveguide` = `1`|
|`bend radius`|number|-|需先设置 `bent waveguide` = `1`|
|`bend waveguide width`|number|-|需先设置 `bent waveguide` = `1`|
|`bent waveguide`|number (0/1) or string|-|-|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`frequency points`|number|-|需先设置 `multi-frequency field` = `1`|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`guess value`|number|-|需先设置 `use max refractive index` = `0`|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`incident mode`|number|-|-|
|`material sampling type`|number (0/1) or string|-|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|-|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`multi-frequency field`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`number of trial modes`|number|-|-|
|`phase shift`|number|-|-|
|`pml cells x1` (`pml cells x min`)|number|-|-|
|`pml cells x2` (`pml cells x max`)|number|-|-|
|`pml cells y1` (`pml cells y min`)|number|-|-|
|`pml cells y2` (`pml cells y max`)|number|-|-|
|`pml cells z1` (`pml cells z min`)|number|-|-|
|`pml cells z2` (`pml cells z max`)|number|-|-|
|`pml kappa`|number|-|需先设置 `advanced pml settings` != `0`|
|`pml polynomial`|number|-|需先设置 `advanced pml settings` != `0`|
|`pml sigma`|number|-|需先设置 `advanced pml settings` != `0`|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`rotation offset`|number|-|-|
|`threshold for pml mode removal`|number|-|需先设置 `automatically remove pml modes` = `1`|
|`total mode`|number|-|-|
|`type`|read-only|-|只读|
|`use max refractive index`|number (0/1) or string|-|-|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|需先设置 `incident axis` != `"x"`|
|`x min`|number|-|需先设置 `incident axis` != `"x"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `incident axis` != `"x"`|
|`y max`|number|-|需先设置 `incident axis` != `"y"`|
|`y min`|number|-|需先设置 `incident axis` != `"y"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `incident axis` != `"y"`|
|`z max`|number|-|需先设置 `incident axis` != `"z"`|
|`z min`|number|-|需先设置 `incident axis` != `"z"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `incident axis` != `"z"`|

### GaussianSource, 3D solver (`addgaussian`, `addgaussiansource`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`distance from focus`|number|-|需先设置 `use thin lens` = `1`（或 `use scalar approximation` = `0`）|
|`distance from waist`|number|-|需先设置 `use scalar approximation` = `1`（或 `use thin lens` = `0`）|
|`elliptically orientation angle`|number|-|需先设置 `global polarization` = `1` 且 `polarization type` = `"Left Elliptically"` 或 `"Right Elliptically"`|
|`elliptically u`|number|-|需先设置 `global polarization` = `1` 且 `polarization type` = `"Left Elliptically"` 或 `"Right Elliptically"`|
|`elliptically v`|number|-|需先设置 `global polarization` = `1` 且 `polarization type` = `"Left Elliptically"` 或 `"Right Elliptically"`|
|`frequency points`|number|-|需先设置 `multi-frequency field` = `1`|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`global polarization`|number (0/1) or string|-|-|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|需先设置 `global polarization` = `1` 且 `polarization type` = `"Linearly"`|
|`local polarization`|number (0/1) or string|-|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`multi-frequency field`|number (0/1) or string|-|-|
|`na`|number|-|需先设置 `use thin lens` = `1`（或 `use scalar approximation` = `0`）|
|`name`|string|-|-|
|`number of plane waves`|number|-|需先设置 `use thin lens` = `1`（或 `use scalar approximation` = `0`）|
|`offset from center`|number|-|需先设置 `use scalar approximation` = `1`（或 `use thin lens` = `0`）|
|`order 1`|number|-|需先设置 `local polarization` = `1` 且 `polarization type` = `"Radially"`、`"Azimuthally"` 或 `"Vortex"`|
|`order 2`|number|-|需先设置 `local polarization` = `1` 且 `polarization type` = `"Radially"`、`"Azimuthally"` 或 `"Vortex"`|
|`phase shift`|number|-|-|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|-|
|`polarization type`|choice|`Global: "Linearly" (1), "Left Circularly" (2), "Right Circularly" (3), "Left Elliptically" (4), "Right Elliptically" (5); Local: "Radially" (1), "Azimuthally" (2), "Vortex" (3), "Random" (4)`|仅 `global polarization` = `1`（设置全局偏振类型）或 `local polarization` = `1`（设置局部偏振类型）时可用|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`use scalar approximation`|number (0/1) or string|-|-|
|`use thin lens`|number (0/1) or string|-|-|
|`user's polarization`|number (0/1) or string|-|-|
|`waist width`|number|-|需先设置 `use scalar approximation` = `1`（或 `use thin lens` = `0`）|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|需先设置 `incident axis` != `"x"`|
|`x min`|number|-|需先设置 `incident axis` != `"x"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `incident axis` != `"x"`|
|`y max`|number|-|需先设置 `incident axis` != `"y"`|
|`y min`|number|-|需先设置 `incident axis` != `"y"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `incident axis` != `"y"`|
|`z max`|number|-|需先设置 `incident axis` != `"z"`|
|`z min`|number|-|需先设置 `incident axis` != `"z"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `incident axis` != `"z"`|

### GaussianSource, 2D or 2.5D solver (`addgaussian`, `addgaussiansource`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`distance from focus`|number|-|需先设置 `use thin lens` = `1`（或 `use scalar approximation` = `0`）|
|`distance from waist`|number|-|需先设置 `use scalar approximation` = `1`（或 `use thin lens` = `0`）|
|`frequency points`|number|-|需先设置 `multi-frequency field` = `1`|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`multi-frequency field`|number (0/1) or string|-|-|
|`na`|number|-|需先设置 `use thin lens` = `1`（或 `use scalar approximation` = `0`）|
|`name`|string|-|-|
|`number of plane waves`|number|-|需先设置 `use thin lens` = `1`（或 `use scalar approximation` = `0`）|
|`offset from center`|number|-|需先设置 `use scalar approximation` = `1`（或 `use thin lens` = `0`）|
|`phase shift`|number|-|-|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`use scalar approximation`|number (0/1) or string|-|-|
|`use thin lens`|number (0/1) or string|-|-|
|`waist width`|number|-|需先设置 `use scalar approximation` = `1`（或 `use thin lens` = `0`）|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|需先设置 `incident axis` != `"x"`|
|`x min`|number|-|需先设置 `incident axis` != `"x"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `incident axis` != `"x"`|
|`y max`|number|-|需先设置 `incident axis` != `"y"`|
|`y min`|number|-|需先设置 `incident axis` != `"y"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `incident axis` != `"y"`|
|`z max`|number|-|需先设置 `incident axis` != `"z"`|
|`z min`|number|-|需先设置 `incident axis` != `"z"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `incident axis` != `"z"`|

### ImportSource, 3D solver (`addimportsource`, `addimportedsource`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|只读（导入光源不支持）|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`finite-difference type`|choice|`"central finite difference" (1), "yeecell-based finite difference" (2)`|-|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`imported data from path`|string|-|-|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|仅未导入场数据前（尚未通过 `imported data from path` 成功加载数据时）可用|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|只读（暂未支持）|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`phase shift`|number|-|-|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|只读（导入光源不支持）|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|需先设置 `incident axis` != `"x"` 且 仅未导入场数据前可用|
|`x min`|number|-|需先设置 `incident axis` != `"x"` 且 仅未导入场数据前可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `incident axis` != `"x"` 且 仅未导入场数据前可用|
|`y max`|number|-|需先设置 `incident axis` != `"y"` 且 仅未导入场数据前可用|
|`y min`|number|-|需先设置 `incident axis` != `"y"` 且 仅未导入场数据前可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `incident axis` != `"y"` 且 仅未导入场数据前可用|
|`z max`|number|-|需先设置 `incident axis` != `"z"` 且 仅未导入场数据前可用|
|`z min`|number|-|需先设置 `incident axis` != `"z"` 且 仅未导入场数据前可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `incident axis` != `"z"` 且 仅未导入场数据前可用|

### ImportSource, 2D or 2.5D solver (`addimportsource`, `addimportedsource`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|只读（导入光源不支持）|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`（或 `2`）|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`）|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`）|
|`continuous wave`|number (0/1) or string|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`finite-difference type`|choice|`"central finite difference" (1), "yeecell-based finite difference" (2)`|-|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|-|
|`imported data from path`|string|-|-|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|仅未导入场数据前（尚未通过 `imported data from path` 成功加载数据时）可用|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|只读（暂未支持）|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`modulated gaussian wave`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`phase shift`|number|-|-|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"`（或 `2`） 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`（或 `1`） 且 `modulated gaussian wave` = `1`|
|`x max`|number|-|需先设置 `incident axis` != `"x"` 且 仅未导入场数据前可用|
|`x min`|number|-|需先设置 `incident axis` != `"x"` 且 仅未导入场数据前可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `incident axis` != `"x"` 且 仅未导入场数据前可用|
|`y max`|number|-|需先设置 `incident axis` != `"y"` 且 仅未导入场数据前可用|
|`y min`|number|-|需先设置 `incident axis` != `"y"` 且 仅未导入场数据前可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `incident axis` != `"y"` 且 仅未导入场数据前可用|
|`z max`|number|-|需先设置 `incident axis` != `"z"` 且 仅未导入场数据前可用|
|`z min`|number|-|需先设置 `incident axis` != `"z"` 且 仅未导入场数据前可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `incident axis` != `"z"` 且 仅未导入场数据前可用|

## Ports

### Port Group, 3D or 2.5D solver (`addportgroup`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`as source port`|string|-|-|
|`as source port id`|number|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"` 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`|
|`incident mode id`|number|-|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"` 且 `modulated gaussian wave` = `1`|
|`min sampling per cycle`|number|-|-|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"` 且 `modulated gaussian wave` = `1`|
|`name`|string|-|-|
|`per # of dx`|number|-|仅对象内部 `spatial_type` 跨越 X 轴（非 `SpatialPoint` / `SpatialLinearY` / `SpatialLinearZ` / `Spatial2DXNormal`）时可用|
|`per # of dy`|number|-|仅对象内部 `spatial_type` 跨越 Y 轴（非 `SpatialPoint` / `SpatialLinearX` / `SpatialLinearZ` / `Spatial2DYNormal`）时可用|
|`per # of dz`|number|-|仅对象内部 `spatial_type` 跨越 Z 轴（非 `SpatialPoint` / `SpatialLinearX` / `SpatialLinearY` / `Spatial2DZNormal`）时可用|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"` 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"` 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"` 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"` 且 `modulated gaussian wave` = `1`|

### Port Group, 2D solver (`addportgroup`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`as source port`|string|-|-|
|`as source port id`|number|-|-|
|`bandwidth`|number|-|需先设置 `frequency/time domain` = `"time domain"` 且 `modulated gaussian wave` = `1` 且 `pulse type` = `"broadband"`|
|`central frequency`|number|-|需先设置 `frequency/time domain` = `"time domain"`|
|`central wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"`|
|`incident mode id`|number|-|-|
|`maximum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"` 且 `modulated gaussian wave` = `1`|
|`min sampling per cycle`|number|-|-|
|`minimum wavelength`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"` 且 `modulated gaussian wave` = `1`|
|`name`|string|-|-|
|`per # of dx`|number|-|仅对象内部 `spatial_type` 跨越 X 轴（非 `SpatialPoint` / `SpatialLinearY` / `SpatialLinearZ` / `Spatial2DXNormal`）时可用|
|`per # of dz`|number|-|仅对象内部 `spatial_type` 跨越 Z 轴（非 `SpatialPoint` / `SpatialLinearX` / `SpatialLinearY` / `Spatial2DZNormal`）时可用|
|`pulse offset`|number|-|需先设置 `frequency/time domain` = `"time domain"` 且 `modulated gaussian wave` = `1`|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|需先设置 `frequency/time domain` = `"time domain"` 且 `modulated gaussian wave` = `1`|
|`pulse width`|number|-|需先设置 `frequency/time domain` = `"time domain"` 且 `modulated gaussian wave` = `1`|
|`type`|read-only|-|只读|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|-|
|`wavelength span`|number|-|需先设置 `frequency/time domain` = `"wavelength(frequency domain)"` 且 `modulated gaussian wave` = `1`|

### EME Port Group

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`as source port`|string|-|-|
|`as source port id`|number|-|-|
|`incident mode id`|number|-|-|
|`name`|string|-|只读（EME 组端口）|
|`type`|read-only|-|只读|

### ModePort, 3D solver (`addmodeport`, `addport`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|-|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`automatically remove pml modes`|number (0/1) or string|-|-|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|需先设置 `bent waveguide` = `1`|
|`bend location x`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location y`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location z`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend orientation`|number|-|需先设置 `bent waveguide` = `1`|
|`bend radius`|number|-|需先设置 `bent waveguide` = `1`|
|`bend waveguide width`|number|-|需先设置 `bent waveguide` = `1`|
|`bent waveguide`|number (0/1) or string|-|-|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`frequency points`|number|-|需先设置 `multi-frequency field` = `1`|
|`guess value`|number|-|需先设置 `use max refractive index` = `0`|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`material sampling type`|number (0/1) or string|-|-|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|-|
|`multi-frequency field`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`number of trial modes`|number|-|-|
|`phase shift`|number|-|-|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|仅 3D 求解器（`is_3d` 非 `2D`/`2.5D`）时可用|
|`pml cells x1` (`pml cells x min`)|number|-|-|
|`pml cells x2` (`pml cells x max`)|number|-|-|
|`pml cells y1` (`pml cells y min`)|number|-|-|
|`pml cells y2` (`pml cells y max`)|number|-|-|
|`pml cells z1` (`pml cells z min`)|number|-|-|
|`pml cells z2` (`pml cells z max`)|number|-|-|
|`pml kappa`|number|-|需先设置 `advanced pml settings` = `1`|
|`pml polynomial`|number|-|需先设置 `advanced pml settings` = `1`|
|`pml sigma`|number|-|需先设置 `advanced pml settings` = `1`|
|`rotation offset`|number|-|-|
|`selected mode indices`|array|-|需先设置 `mode selection` = `"user select"`|
|`selectmode`|number or array|-|-|
|`threshold for pml mode removal`|number|-|需先设置 `automatically remove pml modes` = `1`|
|`total mode`|number|-|-|
|`type`|read-only|-|只读|
|`use max refractive index`|number (0/1) or string|-|-|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|需先设置 `incident axis` != `"x"`|
|`x min`|number|-|需先设置 `incident axis` != `"x"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `incident axis` != `"x"`|
|`y max`|number|-|需先设置 `incident axis` != `"y"`|
|`y min`|number|-|需先设置 `incident axis` != `"y"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `incident axis` != `"y"`|
|`z max`|number|-|需先设置 `incident axis` != `"z"`|
|`z min`|number|-|需先设置 `incident axis` != `"z"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `incident axis` != `"z"`|

### ModePort, 2D or 2.5D solver (`addmodeport`, `addport`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|-|
|`amplitude`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`automatically remove pml modes`|number (0/1) or string|-|-|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|需先设置 `bent waveguide` = `1`|
|`bend location x`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location y`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location z`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend orientation`|number|-|需先设置 `bent waveguide` = `1`|
|`bend radius`|number|-|需先设置 `bent waveguide` = `1`|
|`bend waveguide width`|number|-|需先设置 `bent waveguide` = `1`|
|`bent waveguide`|number (0/1) or string|-|-|
|`cells x`|number|-|-|
|`cells y`|number|-|-|
|`cells z`|number|-|-|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`frequency points`|number|-|需先设置 `multi-frequency field` = `1`|
|`guess value`|number|-|需先设置 `use max refractive index` = `0`|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`material sampling type`|number (0/1) or string|-|-|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|仅在 2D/2.5D 求解器偏振匹配时可设为 `"fundamental te mode"`（需 TE）或 `"fundamental tm mode"`（需 TM）|
|`multi-frequency field`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`number of trial modes`|number|-|-|
|`phase shift`|number|-|-|
|`pml cells x1` (`pml cells x min`)|number|-|-|
|`pml cells x2` (`pml cells x max`)|number|-|-|
|`pml cells y1` (`pml cells y min`)|number|-|-|
|`pml cells y2` (`pml cells y max`)|number|-|-|
|`pml cells z1` (`pml cells z min`)|number|-|-|
|`pml cells z2` (`pml cells z max`)|number|-|-|
|`pml kappa`|number|-|需先设置 `advanced pml settings` = `1`|
|`pml polynomial`|number|-|需先设置 `advanced pml settings` = `1`|
|`pml sigma`|number|-|需先设置 `advanced pml settings` = `1`|
|`rotation offset`|number|-|-|
|`selected mode indices`|array|-|需先设置 `mode selection` = `"user select"`|
|`selectmode`|number or array|-|-|
|`threshold for pml mode removal`|number|-|需先设置 `automatically remove pml modes` = `1`|
|`total mode`|number|-|-|
|`type`|read-only|-|只读|
|`use max refractive index`|number (0/1) or string|-|-|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|需先设置 `incident axis` != `"x"`|
|`x min`|number|-|需先设置 `incident axis` != `"x"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|需先设置 `incident axis` != `"x"`|
|`y max`|number|-|需先设置 `incident axis` != `"y"`|
|`y min`|number|-|需先设置 `incident axis` != `"y"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|需先设置 `incident axis` != `"y"`|
|`z max`|number|-|需先设置 `incident axis` != `"z"`|
|`z min`|number|-|需先设置 `incident axis` != `"z"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|需先设置 `incident axis` != `"z"`|

### EMEPort (`addemeport`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|-|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|-|
|`automatically remove pml modes`|number (0/1) or string|-|-|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|需先设置 `bent waveguide` = `1`|
|`bend location x`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location y`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location z`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend orientation`|number|-|需先设置 `bent waveguide` = `1`|
|`bend radius`|number|-|需先设置 `bent waveguide` = `1`|
|`bent waveguide`|number (0/1) or string|-|-|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|-|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|-|
|`cells x`|number|-|只读（监视器，非端口模式）|
|`cells y`|number|-|只读（监视器，非端口模式）|
|`cells z`|number|-|只读（监视器，非端口模式）|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|只读（由 EME 求解器传播方向决定）|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|仅在 2D/2.5D 求解器偏振匹配时可设为 `"fundamental te mode"`（需 TE）或 `"fundamental tm mode"`（需 TM）|
|`name`|string|-|-|
|`number of trial modes`|number|-|-|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|仅 3D 求解器（`is_3d` 非 `2D`/`2.5D`）时可用|
|`pml cells x1` (`pml cells x min`)|number|-|-|
|`pml cells x2` (`pml cells x max`)|number|-|-|
|`pml cells y1` (`pml cells y min`)|number|-|-|
|`pml cells y2` (`pml cells y max`)|number|-|-|
|`pml kappa`|number|-|需先设置 `advanced pml settings` = `1`|
|`pml polynomial`|number|-|需先设置 `advanced pml settings` = `1`|
|`pml sigma`|number|-|需先设置 `advanced pml settings` = `1`|
|`port location`|choice|`"left" (1), "right" (2)`|-|
|`rotation offset`|number|-|-|
|`selected mode indices`|array|-|需先设置 `mode selection` = `"user select"`|
|`threshold for pml mode removal`|number|-|需先设置 `automatically remove pml modes` = `1`|
|`total mode`|number|-|-|
|`type`|read-only|-|只读|
|`use max refractive index`|number (0/1) or string|-|-|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|仅 EME 传播轴不为 X 且端口 `spatial_type` 跨越 X 轴时可用|
|`x min`|number|-|仅 EME 传播轴不为 X 且端口 `spatial_type` 跨越 X 轴时可用|
|`x pos` (`x`)|number|-|仅 EME 传播轴不为 X 时可用|
|`x span`|number|-|仅 EME 传播轴不为 X 且端口 `spatial_type` 跨越 X 轴时可用|
|`y max`|number|-|仅 EME 传播轴不为 Y 且端口 `spatial_type` 跨越 Y 轴时可用|
|`y min`|number|-|仅 EME 传播轴不为 Y 且端口 `spatial_type` 跨越 Y 轴时可用|
|`y pos` (`y`)|number|-|仅 EME 传播轴不为 Y 时可用|
|`y span`|number|-|仅 EME 传播轴不为 Y 且端口 `spatial_type` 跨越 Y 轴时可用|
|`z max`|number|-|仅 EME 传播轴不为 Z 且端口 `spatial_type` 跨越 Z 轴时可用|
|`z min`|number|-|仅 EME 传播轴不为 Z 且端口 `spatial_type` 跨越 Z 轴时可用|
|`z pos` (`z`)|number|-|仅 EME 传播轴不为 Z 时可用|
|`z span`|number|-|仅 EME 传播轴不为 Z 且端口 `spatial_type` 跨越 Z 轴时可用|

### Import Generation (`addimportgeneration`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`name`|string|-|-|
|`type`|read-only|-|只读|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

## Monitors

### FDFPMonitor (`addpowermonitor`, `addfieldmonitor`, `adddftmonitor`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`apodization center`|number|-|需先设置 `apodization type` != `"none"`|
|`apodization function`|choice|`"gaussian" (1), "bartlett" (2), "blackman" (3), "connes" (4), "cosine" (5), "hanning" (6), "hamming" (7), "welch" (8), "uniform" (9)`|-|
|`apodization time width`|number|-|需先设置 `apodization type` != `"none"`|
|`apodization type`|choice|`"none" (1), "full" (2), "start" (3), "end" (4)`|-|
|`base on source setting`|number (0/1) or string|-|-|
|`central frequency`|number|-|需先设置 `base on source setting` = `0`|
|`central wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`components`|choice|`"all", or combination of "ex", "ey", "ez", "hx", "hy", "hz", "px", "py", "pz"`|需先设置对应已启用的 `px`/`py`/`pz` = `0`（启用坡印廷分量时锁定相关场分量及 `"all"`）|
|`desired sampling`|read-only|-|只读（不可设置）|
|`enable mode expansion`|number (0/1) or string|-|-|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `py` = `0` 且 `pz` = `0`|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `pz` = `0`|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `py` = `0`|
|`frequency spacing`|number|-|需先设置 `base on source setting` = `0`|
|`frequency span`|number|-|需先设置 `base on source setting` = `0`|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `py` = `0` 且 `pz` = `0`|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `pz` = `0`|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `py` = `0`|
|`maximum frequency`|number|-|需先设置 `base on source setting` = `0`|
|`maximum wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`min sampling per cycle`|number|-|-|
|`minimum frequency`|number|-|需先设置 `base on source setting` = `0`|
|`minimum wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`name`|string|-|-|
|`nyquist limit`|read-only|-|只读（不可设置）|
|`per # of dt`|read-only|-|只读（由 `min sampling per cycle` 自动决定）|
|`per # of dx`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`per # of dy`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`per # of dz`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`px`|number (0/1) or string|-|-|
|`py`|number (0/1) or string|-|-|
|`pz`|number (0/1) or string|-|-|
|`record data in pml`|number (0/1) or string|-|-|
|`sampling frequency`|read-only|-|只读（不可设置）|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|-|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|-|
|`wavelength spacing`|number|-|需先设置 `base on source setting` = `0`|
|`wavelength span`|number|-|需先设置 `base on source setting` = `0`|
|`x max`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x min`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`y max`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y min`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`z max`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z min`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|

### FDFPMonitor, mode expansion on, 3D solver (`addpowermonitor`, `addfieldmonitor`, `adddftmonitor`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|需先设置 `enable mode expansion` = `1`|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|需先设置 `enable mode expansion` = `1`|
|`apodization center`|number|-|需先设置 `apodization type` != `"none"`|
|`apodization function`|choice|`"gaussian" (1), "bartlett" (2), "blackman" (3), "connes" (4), "cosine" (5), "hanning" (6), "hamming" (7), "welch" (8), "uniform" (9)`|-|
|`apodization time width`|number|-|需先设置 `apodization type` != `"none"`|
|`apodization type`|choice|`"none" (1), "full" (2), "start" (3), "end" (4)`|-|
|`automatically remove pml modes`|number (0/1) or string|-|需先设置 `enable mode expansion` = `1`|
|`base on source setting`|number (0/1) or string|-|-|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1`|
|`bend location x`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location y`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location z`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend orientation`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1`|
|`bend radius`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1`|
|`bend waveguide width`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1`|
|`bent waveguide`|number (0/1) or string|-|需先设置 `enable mode expansion` = `1`|
|`central frequency`|number|-|需先设置 `base on source setting` = `0`|
|`central wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`components`|choice|`"all", or combination of "ex", "ey", "ez", "hx", "hy", "hz", "px", "py", "pz"`|需先设置对应已启用的 `px`/`py`/`pz` = `0`（启用坡印廷分量时锁定相关场分量及 `"all"`）|
|`desired sampling`|read-only|-|只读（不可设置）|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`enable mode expansion`|number (0/1) or string|-|-|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `py` = `0` 且 `pz` = `0`|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `pz` = `0`|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `py` = `0`|
|`frequency points`|number|-|需先设置 `enable mode expansion` = `1` 且 `multi-frequency field` = `1`|
|`frequency spacing`|number|-|需先设置 `base on source setting` = `0`|
|`frequency span`|number|-|需先设置 `base on source setting` = `0`|
|`guess value`|number|-|需先设置 `enable mode expansion` = `1` 且 `use max refractive index` = `0`|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `py` = `0` 且 `pz` = `0`|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `pz` = `0`|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `py` = `0`|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`material sampling type`|number (0/1) or string|-|需先设置 `enable mode expansion` = `1`|
|`maximum frequency`|number|-|需先设置 `base on source setting` = `0`|
|`maximum wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`min sampling per cycle`|number|-|-|
|`minimum frequency`|number|-|需先设置 `base on source setting` = `0`|
|`minimum wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|需先设置 `enable mode expansion` = `1`|
|`multi-frequency field`|number (0/1) or string|-|需先设置 `enable mode expansion` = `1`|
|`name`|string|-|-|
|`number of trial modes`|number|-|需先设置 `enable mode expansion` = `1`|
|`nyquist limit`|read-only|-|只读（不可设置）|
|`per # of dt`|read-only|-|只读（由 `min sampling per cycle` 自动决定）|
|`per # of dx`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`per # of dy`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`per # of dz`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|需先设置 `enable mode expansion` = `1` 且仅 3D 求解器时可用|
|`pml cells x1` (`pml cells x min`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml cells x2` (`pml cells x max`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml cells y1` (`pml cells y min`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml cells y2` (`pml cells y max`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml cells z1` (`pml cells z min`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml cells z2` (`pml cells z max`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml kappa`|number|-|需先设置 `enable mode expansion` = `1` 且 `advanced pml settings` = `1`|
|`pml polynomial`|number|-|需先设置 `enable mode expansion` = `1` 且 `advanced pml settings` = `1`|
|`pml sigma`|number|-|需先设置 `enable mode expansion` = `1` 且 `advanced pml settings` = `1`|
|`px`|number (0/1) or string|-|-|
|`py`|number (0/1) or string|-|-|
|`pz`|number (0/1) or string|-|-|
|`record data in pml`|number (0/1) or string|-|-|
|`rotation offset`|number|-|需先设置 `enable mode expansion` = `1`|
|`sampling frequency`|read-only|-|只读（不可设置）|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|-|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|-|
|`threshold for pml mode removal`|number|-|需先设置 `enable mode expansion` = `1` 且 `automatically remove pml modes` = `1`|
|`total mode`|number|-|需先设置 `enable mode expansion` = `1`|
|`type`|read-only|-|只读（不可设置）|
|`use max refractive index`|number (0/1) or string|-|需先设置 `enable mode expansion` = `1`|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|-|
|`wavelength spacing`|number|-|需先设置 `base on source setting` = `0`|
|`wavelength span`|number|-|需先设置 `base on source setting` = `0`|
|`x max`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x min`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`y max`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y min`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`z max`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z min`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|

### FDFPMonitor, mode expansion on, 2D or 2.5D solver (`addpowermonitor`, `addfieldmonitor`, `adddftmonitor`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|需先设置 `enable mode expansion` = `1`|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|需先设置 `enable mode expansion` = `1`|
|`apodization center`|number|-|需先设置 `apodization type` != `"none"`|
|`apodization function`|choice|`"gaussian" (1), "bartlett" (2), "blackman" (3), "connes" (4), "cosine" (5), "hanning" (6), "hamming" (7), "welch" (8), "uniform" (9)`|-|
|`apodization time width`|number|-|需先设置 `apodization type` != `"none"`|
|`apodization type`|choice|`"none" (1), "full" (2), "start" (3), "end" (4)`|-|
|`automatically remove pml modes`|number (0/1) or string|-|需先设置 `enable mode expansion` = `1`|
|`base on source setting`|number (0/1) or string|-|-|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1`|
|`bend location x`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location y`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location z`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend orientation`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1`|
|`bend radius`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1`|
|`bend waveguide width`|number|-|需先设置 `enable mode expansion` = `1` 且 `bent waveguide` = `1`|
|`bent waveguide`|number (0/1) or string|-|需先设置 `enable mode expansion` = `1`|
|`central frequency`|number|-|需先设置 `base on source setting` = `0`|
|`central wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`components`|choice|`"all", or combination of "ex", "ey", "ez", "hx", "hy", "hz", "px", "py", "pz"`|需先设置对应已启用的 `px`/`py`/`pz` = `0`（启用坡印廷分量时锁定相关场分量及 `"all"`）|
|`desired sampling`|read-only|-|只读（不可设置）|
|`direction`|choice|`"forward" (1), "backward" (2)`|-|
|`enable mode expansion`|number (0/1) or string|-|-|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `py` = `0` 且 `pz` = `0`|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `pz` = `0`|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `py` = `0`|
|`frequency points`|number|-|需先设置 `enable mode expansion` = `1` 且 `multi-frequency field` = `1`|
|`frequency spacing`|number|-|需先设置 `base on source setting` = `0`|
|`frequency span`|number|-|需先设置 `base on source setting` = `0`|
|`guess value`|number|-|需先设置 `enable mode expansion` = `1` 且 `use max refractive index` = `0`|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `py` = `0` 且 `pz` = `0`|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `pz` = `0`|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `py` = `0`|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|-|
|`material sampling type`|number (0/1) or string|-|需先设置 `enable mode expansion` = `1`|
|`maximum frequency`|number|-|需先设置 `base on source setting` = `0`|
|`maximum wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`min sampling per cycle`|number|-|-|
|`minimum frequency`|number|-|需先设置 `base on source setting` = `0`|
|`minimum wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|需先设置 `enable mode expansion` = `1`（2D/2.5D 下 `"fundamental te mode"` 仅 TE 偏振可用，`"fundamental tm mode"` 仅 TM 偏振可用）|
|`multi-frequency field`|number (0/1) or string|-|需先设置 `enable mode expansion` = `1`|
|`name`|string|-|-|
|`number of trial modes`|number|-|需先设置 `enable mode expansion` = `1`|
|`nyquist limit`|read-only|-|只读（不可设置）|
|`per # of dt`|read-only|-|只读（由 `min sampling per cycle` 自动决定）|
|`per # of dx`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`per # of dy`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`per # of dz`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`pml cells x1` (`pml cells x min`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml cells x2` (`pml cells x max`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml cells y1` (`pml cells y min`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml cells y2` (`pml cells y max`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml cells z1` (`pml cells z min`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml cells z2` (`pml cells z max`)|number|-|需先设置 `enable mode expansion` = `1`|
|`pml kappa`|number|-|需先设置 `enable mode expansion` = `1` 且 `advanced pml settings` = `1`|
|`pml polynomial`|number|-|需先设置 `enable mode expansion` = `1` 且 `advanced pml settings` = `1`|
|`pml sigma`|number|-|需先设置 `enable mode expansion` = `1` 且 `advanced pml settings` = `1`|
|`px`|number (0/1) or string|-|-|
|`py`|number (0/1) or string|-|-|
|`pz`|number (0/1) or string|-|-|
|`record data in pml`|number (0/1) or string|-|-|
|`rotation offset`|number|-|需先设置 `enable mode expansion` = `1`|
|`sampling frequency`|read-only|-|只读（不可设置）|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|-|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|-|
|`threshold for pml mode removal`|number|-|需先设置 `enable mode expansion` = `1` 且 `automatically remove pml modes` = `1`|
|`total mode`|number|-|需先设置 `enable mode expansion` = `1`|
|`type`|read-only|-|只读（不可设置）|
|`use max refractive index`|number (0/1) or string|-|需先设置 `enable mode expansion` = `1`|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|-|
|`wavelength spacing`|number|-|需先设置 `base on source setting` = `0`|
|`wavelength span`|number|-|需先设置 `base on source setting` = `0`|
|`x max`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x min`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`y max`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y min`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`z max`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z min`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|

### TimeMonitor (`addtimemonitor`, `addtime`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`components`|choice|`"all", or combination of "ex", "ey", "ez", "hx", "hy", "hz", "px", "py", "pz"`|需先设置对应已启用的 `px`/`py`/`pz` = `0`（启用坡印廷分量时锁定相关场分量及 `"all"`）|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `py` = `0` 且 `pz` = `0`|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `pz` = `0`|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `py` = `0`|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `py` = `0` 且 `pz` = `0`|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `pz` = `0`|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|需先设置 `px` = `0` 且 `py` = `0`|
|`min sampling per cycle`|number|-|-|
|`name`|string|-|-|
|`per # of dt`|read-only|-|只读（由 `min sampling per cycle` 自动决定）|
|`per # of dx`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`per # of dy`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`per # of dz`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`px`|number (0/1) or string|-|-|
|`py`|number (0/1) or string|-|-|
|`pz`|number (0/1) or string|-|-|
|`record data in pml`|number (0/1) or string|-|-|
|`sampling rate`|read-only|-|只读（不可设置）|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|-|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|-|
|`start time`|number|-|-|
|`stop time`|number|-|需先设置 `stop time type` = `"set stop time"`|
|`stop time type`|choice|`"end of simulation" (1), "set stop time" (2)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x min`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`y max`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y min`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`z max`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z min`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|

### IndexMonitor (`addindexmonitor`, `addindex`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`base on source setting`|number (0/1) or string|-|-|
|`central frequency`|number|-|需先设置 `base on source setting` = `0`|
|`central wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`frequency spacing`|number|-|需先设置 `base on source setting` = `0`|
|`frequency span`|number|-|需先设置 `base on source setting` = `0`|
|`maximum frequency`|number|-|需先设置 `base on source setting` = `0`|
|`maximum wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`minimum frequency`|number|-|需先设置 `base on source setting` = `0`|
|`minimum wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`name`|string|-|-|
|`per # of dx`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`per # of dy`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`per # of dz`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`record data in pml`|number (0/1) or string|-|-|
|`record surface conductivity`|number (0/1) or string|-|-|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|-|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|-|
|`wavelength spacing`|number|-|需先设置 `base on source setting` = `0`|
|`wavelength span`|number|-|需先设置 `base on source setting` = `0`|
|`x max`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x min`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`y max`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y min`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`z max`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z min`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|

### IndexMonitor (EME) (`addemeindex`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`name`|string|-|-|
|`per # of dx`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`per # of dy`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`record surface conductivity`|number (0/1) or string|-|-|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x min`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`y max`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y min`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`z max`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z min`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|

### EMEProfileMonitor (`addemeprofile`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`name`|string|-|-|
|`per # of dx`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`per # of dy`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`propagation direction resolution`|number|-|-|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x min`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`y max`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y min`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`z max`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z min`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|

### RCWAFieldMonitor (`addrcwafieldmonitor`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|-|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|-|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|-|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|-|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|-|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|-|
|`name`|string|-|-|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x grid custom`|array|-|仅 `spatial type` 跨越 X 轴（`"linear x"` / `"2d y normal"` / `"2d z normal"` / `"3d"`）且需先设置 `x grid spacing` = `"custom"`|
|`x grid spacing`|choice|`"uniform" (1), "custom" (2)`|仅 `spatial type` 跨越 X 轴（`"linear x"` / `"2d y normal"` / `"2d z normal"` / `"3d"`）时可用|
|`x max`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x min`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x number points`|number|-|仅 `spatial type` 跨越 X 轴（`"linear x"` / `"2d y normal"` / `"2d z normal"` / `"3d"`）且需先设置 `x grid spacing` = `"uniform"`|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`y grid custom`|array|-|仅 `spatial type` 跨越 Y 轴（`"linear y"` / `"2d x normal"` / `"2d z normal"` / `"3d"`）且需先设置 `y grid spacing` = `"custom"`|
|`y grid spacing`|choice|`"uniform" (1), "custom" (2)`|仅 `spatial type` 跨越 Y 轴（`"linear y"` / `"2d x normal"` / `"2d z normal"` / `"3d"`）时可用|
|`y max`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y min`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y number points`|number|-|仅 `spatial type` 跨越 Y 轴（`"linear y"` / `"2d x normal"` / `"2d z normal"` / `"3d"`）且需先设置 `y grid spacing` = `"uniform"`|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`z grid custom`|array|-|仅 `spatial type` 跨越 Z 轴（`"linear z"` / `"2d x normal"` / `"2d y normal"` / `"3d"`）且需先设置 `z grid spacing` = `"custom"`|
|`z grid spacing`|choice|`"uniform" (1), "custom" (2)`|仅 `spatial type` 跨越 Z 轴（`"linear z"` / `"2d x normal"` / `"2d y normal"` / `"3d"`）时可用|
|`z max`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z min`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z number points`|number|-|仅 `spatial type` 跨越 Z 轴（`"linear z"` / `"2d x normal"` / `"2d y normal"` / `"3d"`）且需先设置 `z grid spacing` = `"uniform"`|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|

### ModeMonitor (`addmodemonitor`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|-|
|`automatically remove pml modes`|number (0/1) or string|-|-|
|`base on source setting`|number (0/1) or string|-|-|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|需先设置 `bent waveguide` = `1`|
|`bend location x`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location y`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend location z`|number|-|需先设置 `bent waveguide` = `1` 且 `bend location` = `"user specified"`|
|`bend orientation`|number|-|需先设置 `bent waveguide` = `1`|
|`bend radius`|number|-|需先设置 `bent waveguide` = `1`|
|`bend waveguide width`|number|-|需先设置 `bent waveguide` = `1`|
|`bent waveguide`|number (0/1) or string|-|-|
|`central frequency`|number|-|需先设置 `base on source setting` = `0`|
|`central wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`frequency points`|number|-|-|
|`frequency spacing`|number|-|需先设置 `base on source setting` = `0`|
|`frequency span`|number|-|需先设置 `base on source setting` = `0`|
|`guess value`|number|-|需先设置 `use max refractive index` = `0`|
|`material sampling type`|number (0/1) or string|-|-|
|`maximum frequency`|number|-|需先设置 `base on source setting` = `0`|
|`maximum wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`minimum frequency`|number|-|需先设置 `base on source setting` = `0`|
|`minimum wavelength`|number|-|需先设置 `base on source setting` = `0`|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|-|
|`multi-frequency field`|number (0/1) or string|-|-|
|`name`|string|-|-|
|`number of trial modes`|number|-|-|
|`pml cells x1` (`pml cells x min`)|number|-|-|
|`pml cells x2` (`pml cells x max`)|number|-|-|
|`pml cells y1` (`pml cells y min`)|number|-|-|
|`pml cells y2` (`pml cells y max`)|number|-|-|
|`pml cells z1` (`pml cells z min`)|number|-|-|
|`pml cells z2` (`pml cells z max`)|number|-|-|
|`pml kappa`|number|-|需先设置 `advanced pml settings` = `1`|
|`pml polynomial`|number|-|需先设置 `advanced pml settings` = `1`|
|`pml sigma`|number|-|需先设置 `advanced pml settings` = `1`|
|`record data in pml`|number (0/1) or string|-|-|
|`record surface conductivity`|number (0/1) or string|-|-|
|`rotation offset`|number|-|-|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|-|
|`threshold for pml mode removal`|number|-|需先设置 `automatically remove pml modes` = `1`|
|`total mode`|number|-|-|
|`type`|read-only|-|只读（不可设置）|
|`use max refractive index`|number (0/1) or string|-|-|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|-|
|`wavelength spacing`|number|-|需先设置 `base on source setting` = `0`|
|`wavelength span`|number|-|需先设置 `base on source setting` = `0`|
|`x max`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x min`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`y max`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y min`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`z max`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z min`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|

### ChargeMonitor (`addchargemonitor`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`name`|string|-|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x min`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|仅 `spatial type` 跨越 X 轴（非 `"point"`、`"linear y"`、`"linear z"`、`"2d x normal"`）时可用|
|`y max`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y min`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|仅 `spatial type` 跨越 Y 轴（非 `"point"`、`"linear x"`、`"linear z"`、`"2d y normal"`）时可用|
|`z max`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z min`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|仅 `spatial type` 跨越 Z 轴（非 `"point"`、`"linear x"`、`"linear y"`、`"2d z normal"`）时可用|

## Doping objects

### Constant Doping (`adddoping`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`concentration`|number|-|-|
|`dopant type`|choice|`"p" (0), "n" (1)`|-|
|`name`|string|-|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

### Diffusion Doping (`adddiffusion`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`concentration`|number|-|-|
|`distribution function`|choice|`"erfc" (0), "gaussian" (1)`|-|
|`dopant type`|choice|`"p" (0), "n" (1)`|-|
|`junction width`|number|-|-|
|`name`|string|-|-|
|`ref concentration`|number|-|-|
|`source face`|choice|`"x upper" (0), "y upper" (1), "z upper" (2), "x lower" (3), "y lower" (4), "z lower" (5)`|-|
|`type`|read-only|-|只读（不可设置）|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|-|
|`x max`|number|-|-|
|`x min`|number|-|-|
|`x pos` (`x`)|number|-|-|
|`x span`|number|-|-|
|`y max`|number|-|-|
|`y min`|number|-|-|
|`y pos` (`y`)|number|-|-|
|`y span`|number|-|-|
|`z max`|number|-|-|
|`z min`|number|-|-|
|`z pos` (`z`)|number|-|-|
|`z span`|number|-|-|

## Interconnect elements

### Straight Waveguide (`addelement "Straight Waveguide"`, `addelement "Straight Waveguide Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`configuration`|string|-|-|
|`delay compensation`|number (0/1)|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`digital filter`|number (0/1)|-|-|
|`dispersion 1`|number|-|-|
|`dispersion 2`|number|-|-|
|`dispersion slope 1`|number|-|-|
|`dispersion slope 2`|number|-|-|
|`effective index 1`|number|-|-|
|`effective index 2`|number|-|-|
|`effective index temperature sensitivity 1`|number|-|-|
|`effective index temperature sensitivity 2`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`excess loss temperature sensitivity 1`|number|-|-|
|`excess loss temperature sensitivity 2`|number|-|-|
|`filter fit tolerance`|number|-|-|
|`fractional delay`|number (0/1)|-|-|
|`frequency`|number|-|-|
|`group index 1`|number|-|-|
|`group index 2`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`label 1`|string|-|-|
|`label 2`|string|-|-|
|`length`|number|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`loss 1`|number|-|-|
|`loss 2`|number|-|-|
|`maximum number of fir taps`|number|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`nominal temperature`|number|-|-|
|`number of fir taps`|number|-|-|
|`number of taps estimation`|string|-|-|
|`orthogonal identifier 1`|number|-|-|
|`orthogonal identifier 2`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`single tap filter`|number (0/1)|-|-|
|`temperature`|number|-|-|
|`thermal effects`|number (0/1)|-|-|
|`thermal fill factor`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Waveguide Arc Bend (`addelement "Waveguide Arc Bend"`, `addelement "Waveguide Arc Bend Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`angle`|number|-|-|
|`annotate`|number (0/1)|-|-|
|`configuration`|string|-|-|
|`delay compensation`|number (0/1)|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`digital filter`|number (0/1)|-|-|
|`dispersion 1`|number|-|-|
|`dispersion 2`|number|-|-|
|`dispersion slope 1`|number|-|-|
|`dispersion slope 2`|number|-|-|
|`effective index 1`|number|-|-|
|`effective index 2`|number|-|-|
|`effective index temperature sensitivity 1`|number|-|-|
|`effective index temperature sensitivity 2`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`excess loss temperature sensitivity 1`|number|-|-|
|`excess loss temperature sensitivity 2`|number|-|-|
|`filter fit tolerance`|number|-|-|
|`fractional delay`|number (0/1)|-|-|
|`frequency`|number|-|-|
|`group index 1`|number|-|-|
|`group index 2`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`label 1`|string|-|-|
|`label 2`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`loss 1`|number|-|-|
|`loss 2`|number|-|-|
|`maximum number of fir taps`|number|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`nominal temperature`|number|-|-|
|`number of fir taps`|number|-|-|
|`number of taps estimation`|string|-|-|
|`orthogonal identifier 1`|number|-|-|
|`orthogonal identifier 2`|number|-|-|
|`prefix`|string|-|-|
|`radius`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`single tap filter`|number (0/1)|-|-|
|`temperature`|number|-|-|
|`thermal effects`|number (0/1)|-|-|
|`thermal fill factor`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Waveguide Coupler (`addelement "Waveguide Coupler"`, `addelement "Waveguide Coupler Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`configuration`|string|-|-|
|`conjugate`|number (0/1)|-|-|
|`coupling coefficient 1`|number|-|-|
|`coupling coefficient 2`|number|-|-|
|`coupling coefficients 1`|matrix|-|-|
|`coupling coefficients 2`|matrix|-|-|
|`cross over length 1`|number|-|-|
|`cross over length 2`|number|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`filter delay`|number|-|-|
|`filter fit tolerance`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`input parameter`|string|-|-|
|`insertion loss`|number|-|-|
|`keywords`|string|-|-|
|`label 1`|string|-|-|
|`label 2`|string|-|-|
|`length`|number|-|-|
|`library`|string|-|-|
|`load from file`|number (0/1)|-|-|
|`local path`|string|-|-|
|`maximum number of fir taps`|number|-|-|
|`measurement filename 1`|string|-|-|
|`measurement filename 2`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`number of fir taps`|number|-|-|
|`number of taps estimation`|string|-|-|
|`orthogonal identifier 1`|number|-|-|
|`orthogonal identifier 2`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`single tap filter`|number (0/1)|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Waveguide Y Branch (`addelement "Waveguide Y Branch"`, `addelement "Waveguide Splitter"`, `addelement "Waveguide Combiner"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`configuration`|string|-|-|
|`coupling coefficient 1`|number|-|-|
|`coupling coefficient 2`|number|-|-|
|`cross over length 1`|number|-|-|
|`cross over length 2`|number|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`input parameter`|string|-|-|
|`insertion loss`|number|-|-|
|`keywords`|string|-|-|
|`label 1`|string|-|-|
|`label 2`|string|-|-|
|`length`|number|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`orthogonal identifier 1`|number|-|-|
|`orthogonal identifier 2`|number|-|-|
|`phase shift`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Waveguide Crossing (`addelement "Waveguide Crossing"`, `addelement "Waveguide Crossing Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`configuration`|string|-|-|
|`cross talk 1`|number|-|-|
|`cross talk 2`|number|-|-|
|`crosstalk phase 1`|number|-|-|
|`crosstalk phase 2`|number|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`label 1`|string|-|-|
|`label 2`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`orthogonal identifier 1`|number|-|-|
|`orthogonal identifier 2`|number|-|-|
|`prefix`|string|-|-|
|`reflection 1`|number|-|-|
|`reflection 2`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`transmission 1`|number|-|-|
|`transmission 2`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Double Bus Ring Resonator (`addelement "Double Bus Ring Resonator"`, `addelement "Double Bus Ring Resonator Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`configuration`|string|-|-|
|`coupling coefficient 1 1`|number|-|-|
|`coupling coefficient 1 2`|number|-|-|
|`coupling coefficient 2 1`|number|-|-|
|`coupling coefficient 2 2`|number|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`dispersion 1`|number|-|-|
|`dispersion 2`|number|-|-|
|`dispersion slope 1`|number|-|-|
|`dispersion slope 2`|number|-|-|
|`effective index 1`|number|-|-|
|`effective index 2`|number|-|-|
|`effective index temperature sensitivity 1`|number|-|-|
|`effective index temperature sensitivity 2`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`excess loss temperature sensitivity 1`|number|-|-|
|`excess loss temperature sensitivity 2`|number|-|-|
|`filter delay`|number|-|-|
|`filter fit tolerance`|number|-|-|
|`frequency`|number|-|-|
|`group index 1`|number|-|-|
|`group index 2`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`label 1`|string|-|-|
|`label 2`|string|-|-|
|`length`|number|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`loss 1`|number|-|-|
|`loss 2`|number|-|-|
|`maximum number of fir taps`|number|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`nominal temperature`|number|-|-|
|`number of fir taps`|number|-|-|
|`number of taps estimation`|string|-|-|
|`orthogonal identifier 1`|number|-|-|
|`orthogonal identifier 2`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`single tap filter`|number (0/1)|-|-|
|`temperature`|number|-|-|
|`thermal effects`|number (0/1)|-|-|
|`thermal fill factor`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Mach Zehnder Interferometer (`addelement "Mach Zehnder Interferometer"`, `addelement "Mach Zehnder Interferometer Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`configuration`|string|-|-|
|`coupling coefficient 1 1`|number|-|-|
|`coupling coefficient 1 2`|number|-|-|
|`coupling coefficient 2 1`|number|-|-|
|`coupling coefficient 2 2`|number|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`dispersion 1`|number|-|-|
|`dispersion 2`|number|-|-|
|`dispersion slope 1`|number|-|-|
|`dispersion slope 2`|number|-|-|
|`effective index 1`|number|-|-|
|`effective index 2`|number|-|-|
|`effective index temperature sensitivity 1`|number|-|-|
|`effective index temperature sensitivity 2`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`excess loss temperature sensitivity 1`|number|-|-|
|`excess loss temperature sensitivity 2`|number|-|-|
|`filter delay`|number|-|-|
|`filter fit tolerance`|number|-|-|
|`frequency`|number|-|-|
|`group index 1`|number|-|-|
|`group index 2`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`label 1`|string|-|-|
|`label 2`|string|-|-|
|`length 1`|number|-|-|
|`length 2`|number|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`loss 1`|number|-|-|
|`loss 2`|number|-|-|
|`maximum number of fir taps`|number|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`nominal temperature`|number|-|-|
|`number of fir taps`|number|-|-|
|`number of taps estimation`|string|-|-|
|`orthogonal identifier 1`|number|-|-|
|`orthogonal identifier 2`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`single tap filter`|number (0/1)|-|-|
|`temperature`|number|-|-|
|`thermal effects`|number (0/1)|-|-|
|`thermal fill factor`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Bragg Grating (`addelement "Bragg Grating"`, `addelement "Bragg Grating Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`apodization filename`|string|-|-|
|`apodization function`|number or string|-|-|
|`apodization parameter`|number|-|-|
|`apodization table`|matrix|-|-|
|`chirp coefficient`|number|-|-|
|`chirp filename`|string|-|-|
|`chirp function`|string|-|-|
|`chirp parameter`|number|-|-|
|`chirp table`|matrix|-|-|
|`configuration`|string|-|-|
|`coupling parameter`|string|-|-|
|`delay compensation`|number (0/1)|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`digital filter`|number (0/1)|-|-|
|`effective index 1`|number|-|-|
|`effective index 2`|number|-|-|
|`effective index change ac`|number|-|-|
|`effective index change dc`|number|-|-|
|`effective index temperature sensitivity 1`|number|-|-|
|`effective index temperature sensitivity 2`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`excess loss temperature sensitivity 1`|number|-|-|
|`excess loss temperature sensitivity 2`|number|-|-|
|`facet phase left 1`|number|-|-|
|`facet phase left 2`|number|-|-|
|`facet phase right 1`|number|-|-|
|`facet phase right 2`|number|-|-|
|`facet reflectivity left 1`|number|-|-|
|`facet reflectivity left 2`|number|-|-|
|`facet reflectivity right 1`|number|-|-|
|`facet reflectivity right 2`|number|-|-|
|`filter delay`|number|-|-|
|`filter fit tolerance`|number|-|-|
|`frequency`|number|-|-|
|`grating coupling coefficient`|number|-|-|
|`group index 1`|number|-|-|
|`group index 2`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`input parameter`|string|-|-|
|`keywords`|string|-|-|
|`label 1`|string|-|-|
|`label 2`|string|-|-|
|`length`|number|-|-|
|`library`|string|-|-|
|`load apodization from file`|number (0/1)|-|-|
|`load chirp from file`|number (0/1)|-|-|
|`local path`|string|-|-|
|`loss 1`|number|-|-|
|`loss 2`|number|-|-|
|`maximum number of fir taps`|number|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`nominal temperature`|number|-|-|
|`number of fir taps`|number|-|-|
|`number of steps`|number|-|-|
|`number of taps estimation`|string|-|-|
|`orthogonal identifier 1`|number|-|-|
|`orthogonal identifier 2`|number|-|-|
|`period`|number|-|-|
|`phase shift`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`single tap filter`|number (0/1)|-|-|
|`temperature`|number|-|-|
|`thermal effects`|number (0/1)|-|-|
|`thermal fill factor`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### CW Laser (`addelement "CW Laser"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`automatic seed`|number (0/1)|-|-|
|`azimuth`|number|-|-|
|`description`|string|-|-|
|`ellipticity`|number|-|-|
|`enable RIN`|number (0/1)|-|-|
|`enabled`|number (0/1)|-|-|
|`frequency`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`label 1`|string|-|-|
|`label 2`|string|-|-|
|`library`|string|-|-|
|`linewidth`|number|-|-|
|`linewidth distribution`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`number of output signals`|number|-|-|
|`orthogonal identifier 1`|number|-|-|
|`orthogonal identifier 2`|number|-|-|
|`output signal mode`|string|-|-|
|`phase`|number|-|-|
|`power`|number|-|-|
|`prefix`|string|-|-|
|`reference power`|number|-|-|
|`RIN`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`sample rate`|number|-|-|
|`seed`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Optical Amplitude Modulator (`addelement "Optical Amplitude Modulator"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`description`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`modes`|array|-|-|
|`modulation index`|number|-|-|
|`name`|string|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Optical Modulator Measured (`addelement "Optical Modulator Measured"`, `addelement "Optical Modulator Measured Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`absorption coefficient a`|number|-|-|
|`absorption coefficient b`|number|-|-|
|`absorption coefficient c`|number|-|-|
|`absorption coefficient d`|number|-|-|
|`annotate`|number (0/1)|-|-|
|`characteristic impedance`|number|-|-|
|`configuration`|string|-|-|
|`description`|string|-|-|
|`electrode type`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`frequency`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`impedance mismatch`|number (0/1)|-|-|
|`input parameter`|string|-|-|
|`keywords`|string|-|-|
|`length`|number|-|-|
|`library`|string|-|-|
|`load from file`|number (0/1)|-|-|
|`local path`|string|-|-|
|`measurement`|matrix|-|-|
|`measurement filename`|string|-|-|
|`measurement type`|string|-|-|
|`microwave index`|number|-|-|
|`microwave loss`|number|-|-|
|`model`|string|-|-|
|`modes`|array|-|-|
|`name`|string|-|-|
|`number of steps`|number|-|-|
|`optical index`|number|-|-|
|`phase coefficient a`|number|-|-|
|`phase coefficient b`|number|-|-|
|`phase coefficient c`|number|-|-|
|`phase coefficient d`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`source impedance`|number|-|-|
|`terminating impedance`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Optical Attenuator (`addelement "Optical Attenuator"`, `addelement "Optical Attenuator Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`attenuation`|number|-|-|
|`configuration`|string|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`enable return loss`|number (0/1)|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`modes`|array|-|-|
|`name`|string|-|-|
|`prefix`|string|-|-|
|`return loss`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Optical Switch (`addelement "Optical Switch"`, `addelement "Optical Switch Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`configuration`|string|-|-|
|`control`|string|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`insertion loss`|number|-|-|
|`isolation`|number|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`modes`|array|-|-|
|`name`|string|-|-|
|`prefix`|string|-|-|
|`return loss`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Optical Y Switch (`addelement "Optical Y Switch"`, `addelement "Optical Y Switch Unidirectional"`, `addelement "Optical Y Select Unidirectional"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`configuration`|string|-|-|
|`control`|string|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`insertion loss`|number|-|-|
|`isolation`|number|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`modes`|array|-|-|
|`name`|string|-|-|
|`prefix`|string|-|-|
|`return loss`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### PIN Photodetector (`addelement "PIN Photodetector"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`automatic seed`|number (0/1)|-|-|
|`convert noise bins`|number (0/1)|-|-|
|`dark current`|number|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`enable power saturation`|number (0/1)|-|-|
|`enable shot noise`|number (0/1)|-|-|
|`enable thermal noise`|number (0/1)|-|-|
|`enabled`|number (0/1)|-|-|
|`filter delay`|number|-|-|
|`filter fit tolerance`|number|-|-|
|`frequency`|number|-|-|
|`frequency at max power`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`input parameter`|string|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`load from file`|number (0/1)|-|-|
|`local path`|string|-|-|
|`maximum number of fir taps`|number|-|-|
|`measurement`|matrix|-|-|
|`measurement filename`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`number of fir taps`|number|-|-|
|`number of taps estimation`|string|-|-|
|`prefix`|string|-|-|
|`responsivity`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`saturation power`|number|-|-|
|`seed`|number|-|-|
|`single tap filter`|number (0/1)|-|-|
|`thermal noise`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Optical Network Analyzer (`addelement "Optical Network Analyzer"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`analysis type`|number or string|-|-|
|`angle unit`|string|-|-|
|`annotate`|number (0/1)|-|-|
|`append`|number (0/1)|-|-|
|`calculate dispersion slope`|number (0/1)|-|-|
|`center frequency`|number|-|-|
|`data export`|number (0/1)|-|-|
|`delay`|number|-|-|
|`description`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`excitation`|string|-|-|
|`filename`|string|-|-|
|`frequency range`|number|-|-|
|`fwhm excursion`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`include delays`|number (0/1)|-|-|
|`input parameter`|string|-|-|
|`input signal index`|number|-|-|
|`input signal selection`|string|-|-|
|`keywords`|string|-|-|
|`label`|string|-|-|
|`library`|string|-|-|
|`limit time range`|number (0/1)|-|-|
|`local path`|string|-|-|
|`maximum number of iterations`|number|-|-|
|`minimum amplitude`|number|-|-|
|`minimum angle`|number|-|-|
|`minimum loss`|number|-|-|
|`model`|string|-|-|
|`multithreading`|number (0/1)|-|-|
|`name`|string|-|-|
|`number of input ports`|number|-|-|
|`number of output signals`|number|-|-|
|`number of peaks`|number|-|-|
|`number of points`|number|-|-|
|`number of threads`|number|-|-|
|`orthogonal identifier`|number|-|-|
|`output signal mode`|string|-|-|
|`peak analysis`|number (0/1)|-|-|
|`peak at maximum`|number (0/1)|-|-|
|`peak excursion`|number|-|-|
|`peak threshold`|number|-|-|
|`pit excursion`|number|-|-|
|`plot kind`|string|-|-|
|`power`|number|-|-|
|`prefix`|string|-|-|
|`relative to center`|number (0/1)|-|-|
|`rotated`|number (0/1)|-|-|
|`sensitivity`|number|-|-|
|`single mode`|number (0/1)|-|-|
|`start frequency`|number|-|-|
|`start time`|number|-|-|
|`stop frequency`|number|-|-|
|`stop on convergence`|number (0/1)|-|-|
|`stop time`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Optical Spectrum Analyzer (`addelement "Optical Spectrum Analyzer"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`bandwidth`|number|-|-|
|`description`|string|-|-|
|`display memory length`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`icon type`|string|-|-|
|`include delays`|number (0/1)|-|-|
|`input signal index`|number|-|-|
|`input signal selection`|string|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`limit display memory`|number (0/1)|-|-|
|`limit frequency range`|number (0/1)|-|-|
|`limit time range`|number (0/1)|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`plot format`|string|-|-|
|`plot kind`|string|-|-|
|`power unit`|string|-|-|
|`prefix`|string|-|-|
|`reference level`|number|-|-|
|`refresh`|number (0/1)|-|-|
|`refresh length`|number|-|-|
|`resolution`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`sensitivity`|number|-|-|
|`spectrogram`|number (0/1)|-|-|
|`spectrogram time overlap`|number|-|-|
|`spectrogram time window`|number|-|-|
|`spectrogram window function`|string|-|-|
|`start frequency`|number|-|-|
|`start time`|number|-|-|
|`stop frequency`|number|-|-|
|`stop time`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Optical Oscilloscope (`addelement "Optical Oscilloscope"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`automatic seed`|number (0/1)|-|-|
|`convert noise bins`|number (0/1)|-|-|
|`description`|string|-|-|
|`display memory length`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`frequency`|number|-|-|
|`frequency at max power`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`icon type`|string|-|-|
|`include delays`|number (0/1)|-|-|
|`input signal index`|number|-|-|
|`input signal selection`|string|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`limit display memory`|number (0/1)|-|-|
|`limit time range`|number (0/1)|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`plot format`|string|-|-|
|`power unit`|string|-|-|
|`prefix`|string|-|-|
|`refresh`|number (0/1)|-|-|
|`refresh length`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`seed`|number|-|-|
|`sensitivity`|number|-|-|
|`start time`|number|-|-|
|`stop time`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Oscilloscope (`addelement "Oscilloscope"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`description`|string|-|-|
|`display memory length`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`icon type`|string|-|-|
|`include delays`|number (0/1)|-|-|
|`input signal index`|number|-|-|
|`input signal selection`|string|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`limit display memory`|number (0/1)|-|-|
|`limit time range`|number (0/1)|-|-|
|`local path`|string|-|-|
|`minimum amplitude`|number|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`prefix`|string|-|-|
|`refresh`|number (0/1)|-|-|
|`refresh length`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`start time`|number|-|-|
|`stop time`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Spectrum Analyzer (`addelement "Spectrum Analyzer"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`bandwidth`|number|-|-|
|`description`|string|-|-|
|`display memory length`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`frequency range`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`icon type`|string|-|-|
|`include delays`|number (0/1)|-|-|
|`input signal index`|number|-|-|
|`input signal selection`|string|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`limit display memory`|number (0/1)|-|-|
|`limit frequency range`|number (0/1)|-|-|
|`limit time range`|number (0/1)|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`plot format`|string|-|-|
|`power unit`|string|-|-|
|`prefix`|string|-|-|
|`reference level`|number|-|-|
|`refresh`|number (0/1)|-|-|
|`refresh length`|number|-|-|
|`remove dc`|number (0/1)|-|-|
|`resolution`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`sensitivity`|number|-|-|
|`spectrogram`|number (0/1)|-|-|
|`spectrogram time overlap`|number|-|-|
|`spectrogram time window`|number|-|-|
|`spectrogram window function`|string|-|-|
|`start time`|number|-|-|
|`stop time`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Logic Analyzer (`addelement "Logic Analyzer"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`description`|string|-|-|
|`display memory length`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`icon type`|string|-|-|
|`include delays`|number (0/1)|-|-|
|`input signal index`|number|-|-|
|`input signal selection`|string|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`limit display memory`|number (0/1)|-|-|
|`limit time range`|number (0/1)|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`prefix`|string|-|-|
|`refresh`|number (0/1)|-|-|
|`refresh length`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`start time`|number|-|-|
|`stop time`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Eye Diagram (`addelement "Eye Diagram"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`BER estimation`|string|-|-|
|`binning size`|number|-|-|
|`bit pattern input`|string|-|-|
|`bitrate`|number|-|-|
|`calculate graphs`|number (0/1)|-|-|
|`calculate measurements`|number (0/1)|-|-|
|`clock recovery`|string|-|-|
|`color grading`|number (0/1)|-|-|
|`decision instant`|number|-|-|
|`decision point`|number|-|-|
|`description`|string|-|-|
|`display memory length`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`eye opening tolerance`|number|-|-|
|`eye period`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`icon type`|string|-|-|
|`ignore end periods`|number|-|-|
|`ignore start periods`|number|-|-|
|`include delays`|number (0/1)|-|-|
|`input signal index`|number|-|-|
|`input signal selection`|string|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`limit display memory`|number (0/1)|-|-|
|`limit time range`|number (0/1)|-|-|
|`local path`|string|-|-|
|`minimum amplitude`|number|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`number of levels`|number|-|-|
|`plot waveforms`|number (0/1)|-|-|
|`prefix`|string|-|-|
|`random sampling`|number (0/1)|-|-|
|`refresh`|number (0/1)|-|-|
|`refresh length`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`signal reference input`|string|-|-|
|`smoothness`|number|-|-|
|`start time`|number|-|-|
|`stop time`|number|-|-|
|`synchronization delay`|number|-|-|
|`threshold`|number|-|-|
|`time unit`|string|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Data Recovery (`addelement "Data Recovery"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`bitrate`|number|-|-|
|`decision instant`|number|-|-|
|`decision method`|string|-|-|
|`decision point`|number|-|-|
|`description`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`load threshold from file`|number (0/1)|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`noise variance`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`synchronization delay`|number|-|-|
|`threshold filename`|string|-|-|
|`threshold table`|matrix|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### PRBS Generator (`addelement "PRBS Generator"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`automatic seed`|number (0/1)|-|-|
|`bitrate`|number|-|-|
|`codeword`|string|-|-|
|`description`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`measurement filename`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`number of output signals`|number|-|-|
|`order`|number|-|-|
|`output`|string|-|-|
|`output signal mode`|string|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`seed`|number|-|-|
|`time window`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### NRZ Pulse Generator (`addelement "NRZ Pulse Generator"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`annotate`|number (0/1)|-|-|
|`bias`|number|-|-|
|`description`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`fall period`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`output signal mode`|string|-|-|
|`overshoot factor`|number|-|-|
|`overshoot period`|number|-|-|
|`pre emphasis`|number (0/1)|-|-|
|`prefix`|string|-|-|
|`rise period`|number|-|-|
|`rotated`|number (0/1)|-|-|
|`sample rate`|number|-|-|
|`type`|read-only|-|-|
|`undershoot factor`|number|-|-|
|`undershoot period`|number|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### LP Bessel Filter (`addelement "LP Bessel Filter"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`cutoff frequency`|number|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`insertion loss`|number|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`order`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Traveling Wave Electrode (`addelement "Traveling Wave Electrode"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`characteristic impedance filename`|string|-|-|
|`characteristic impedance table`|matrix|-|-|
|`characteristic impedance type`|string|-|-|
|`characteristic reactance`|number|-|-|
|`characteristic resistance`|number|-|-|
|`constant junction capacitance`|number|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`enabled`|number (0/1)|-|-|
|`filter delay`|number|-|-|
|`filter fit tolerance`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`junction capacitance filename`|string|-|-|
|`junction capacitance table`|matrix|-|-|
|`junction capacitance type`|string|-|-|
|`junction resistance`|number|-|-|
|`keywords`|string|-|-|
|`length`|number|-|-|
|`library`|string|-|-|
|`load characteristic impedance from file`|number (0/1)|-|-|
|`load junction capacitance from file`|number (0/1)|-|-|
|`load loss from file`|number (0/1)|-|-|
|`load microwave index from file`|number (0/1)|-|-|
|`load source impedance from file`|number (0/1)|-|-|
|`load terminating impedance from file`|number (0/1)|-|-|
|`local path`|string|-|-|
|`loss filename`|string|-|-|
|`loss reference frequency`|number|-|-|
|`loss table`|matrix|-|-|
|`loss type`|string|-|-|
|`maximum number of fir taps`|number|-|-|
|`microwave index`|number|-|-|
|`microwave index filename`|string|-|-|
|`microwave index table`|matrix|-|-|
|`microwave index type`|string|-|-|
|`microwave loss`|number|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`number of fir taps`|number|-|-|
|`number of taps estimation`|string|-|-|
|`optical index`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`single tap filter`|number (0/1)|-|-|
|`source impedance filename`|string|-|-|
|`source impedance table`|matrix|-|-|
|`source impedance type`|string|-|-|
|`source reactance`|number|-|-|
|`source resistance`|number|-|-|
|`stop frequency`|number|-|-|
|`terminating impedance filename`|string|-|-|
|`terminating impedance table`|matrix|-|-|
|`terminating impedance type`|string|-|-|
|`terminating reactance`|number|-|-|
|`terminating resistance`|number|-|-|
|`time variant digital filter`|number (0/1)|-|-|
|`transfer function`|matrix|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Digital Logic (`addelement "Digital Logic"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`description`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`logic operator`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`number of input ports`|number|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Digital NOT (`addelement "Digital NOT"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`description`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### DC Source (`addelement "DC Source"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`amplitude`|number|-|-|
|`annotate`|number (0/1)|-|-|
|`description`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`number of output signals`|number|-|-|
|`output signal mode`|string|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`sample rate`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Compound Element (`addelement "Compound Element"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`analysis script`|string|-|-|
|`annotate`|number (0/1)|-|-|
|`bitrate`|number|-|-|
|`check internal monitors`|number (0/1)|-|-|
|`component id`|string|-|-|
|`deadlock resolution`|string|-|-|
|`delay insertion`|number (0/1)|-|-|
|`description`|string|-|-|
|`diagnostic data export`|number (0/1)|-|-|
|`diagnostic data filename`|string|-|-|
|`diagnostic size`|number|-|-|
|`diagnostic start frequency`|number|-|-|
|`diagnostic stop frequency`|number|-|-|
|`digital filter type`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`expandable`|number (0/1)|-|-|
|`filter delay`|number|-|-|
|`filter fit number of iterations`|number|-|-|
|`filter fit rolloff`|number|-|-|
|`filter fit tolerance`|number|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`import file`|string|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`internal electrical equivalent`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`layout name`|string|-|-|
|`library`|string|-|-|
|`local path`|string|-|-|
|`maximum number of fir taps`|number|-|-|
|`maximum number of iir taps`|number|-|-|
|`mcs`|number (0/1)|-|-|
|`mcs filename`|string|-|-|
|`model`|string|-|-|
|`modes`|array|-|-|
|`name`|string|-|-|
|`number of fir taps`|number|-|-|
|`number of iir taps`|number|-|-|
|`number of output signals`|number|-|-|
|`number of taps estimation`|string|-|-|
|`output signal mode`|string|-|-|
|`prefix`|string|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`run setup script`|number (0/1)|-|-|
|`sample rate`|number|-|-|
|`scattering data analysis`|number (0/1)|-|-|
|`setup script`|string|-|-|
|`spt file`|string|-|-|
|`temperature`|number|-|-|
|`time window`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`version`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|

### Optical N Port S-Parameter (`addelement "Optical N Port S-Parameter"`)

|属性 (Property)|支持的参数类型 (Value Type)|可选值 (Options)|前置设置 (Prerequisites)|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|-|
|`configuration`|string|-|-|
|`delay compensation`|number (0/1)|-|-|
|`description`|string|-|-|
|`diagnostic size`|number|-|-|
|`digital filter type`|string|-|-|
|`enabled`|number (0/1)|-|-|
|`filter fit number of iterations`|number|-|-|
|`filter fit rolloff`|number|-|-|
|`filter fit tolerance`|number|-|-|
|`fractional delay`|number (0/1)|-|-|
|`horizontal flipped`|number (0/1)|-|-|
|`initialize filter taps`|number (0/1)|-|-|
|`keywords`|string|-|-|
|`library`|string|-|-|
|`load from file`|number (0/1)|-|-|
|`local path`|string|-|-|
|`maximum number of fir taps`|number|-|-|
|`maximum number of iir taps`|number|-|-|
|`model`|string|-|-|
|`name`|string|-|-|
|`number of fir taps`|number|-|-|
|`number of iir taps`|number|-|-|
|`number of taps estimation`|string|-|-|
|`order`|number|-|-|
|`passivity`|number (0/1)|-|-|
|`passivity tolerance`|number|-|-|
|`prefix`|string|-|-|
|`reciprocity`|number (0/1)|-|-|
|`remove disconnected ports`|number (0/1)|-|-|
|`rotated`|number (0/1)|-|-|
|`run diagnostic`|number (0/1)|-|-|
|`s parameters filename`|string|-|-|
|`temperature`|number|-|-|
|`type`|read-only|-|-|
|`url`|string|-|-|
|`vertical flipped`|number (0/1)|-|-|
|`window function`|string|-|-|
|`x coordinate`|number|-|-|
|`x position`|number|-|-|
|`y coordinate`|number|-|-|
|`y position`|number|-|-|
