---
title: Object Properties List by Object
description: Lists the properties that get returns for every object type and every INTERCONNECT element.
keywords: Object properties,property list,get,set,FDTD,FDFD,FDE,EME,RCWA,FDCharge,INTERCONNECT
businessId: Script-Commands_object-properties-list
language: en-US
sort:
published: true
date: 2026-12-17T01:50:00.000Z
tags: Script
editor: markdown
dateCreated: 2026-12-10T01:50:00.000Z
---

# Object Properties List by Object

**Lists the properties that `get` returns for every object type and every INTERCONNECT element; `set` accepts the same names (read-only properties cannot be modified with `set`).**

`get` lists the properties of the selected object as a column of strings, sorted in case-insensitive alphabetical order.

The tables below list, for each object type that can be created by an `add*` command or, in INTERCONNECT, by `addelement`, every property returned by `get` (one property per row; accepted script aliases such as `x` for `x pos` are shown in parentheses) along with its accepted `set` value type and the prerequisite keys that must be set first on that object. Prerequisites are listed for each object, so each row only lists conditions that apply to that object; Interconnect elements are not covered and show `None`.

> **Notes:**
> - Under the **FDCharge** solver, every primitive structure additionally includes 4 electrical contact properties: `fixed type`, `fixed voltage`, `is electrical contact`, and `transient voltage matrix`.
> - For structures whose extrusion axis depends on `scene view type` (XY / ZY / ZX), the table lists the union of view-dependent properties (e.g., `x/y/z min/max/span`, `top/bottom x/y/z span`, `center x/y/z pos`, `center start/end x/y/z`).
> - `Structure Group` and `Analysis Group` dynamically include user-defined setup/analysis variables added via `addsetupvariable` / `addanalysisvariable`.
> - For property-centric alphabetical lookup and prerequisite keys required before calling `set`, see [Object Properties Alphabetical List](object-properties-alphabetical.md).

## Structures

### Polygon (`addpoly`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`vertices`|matrix|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Triangle (`addtriangle`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`vertices`|matrix|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Rectangle (`addrect`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Circle (`addcircle`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`detail`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`radius` (`outer radius (Ring)`)|number|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`span angle` (`theta span (Ring)`)|number|-|None|
|`start angle` (`theta start (Ring)`)|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Ellipse (`addellipse`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`detail`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`make ellipse`|number|-|None|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`radius` (`outer radius (Ring)`)|number|-|None|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|Set `make ellipse` = `1` first|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`span angle` (`theta span (Ring)`)|number|-|None|
|`start angle` (`theta start (Ring)`)|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Sector (`addsector`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`detail`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`make ellipse`|number|-|None|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`radius` (`outer radius (Ring)`)|number|-|None|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|Set `make ellipse` = `1` first|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`span angle` (`theta span (Ring)`)|number|-|None|
|`start angle` (`theta start (Ring)`)|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Circle Ring (`addcirclering`, `addring`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`detail`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`radius` (`outer radius (Ring)`)|number|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`span angle` (`theta span (Ring)`)|number|-|None|
|`start angle` (`theta start (Ring)`)|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`width`|number|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Ellipse Ring (`addellipsering`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`detail`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`make ellipse`|number|-|None|
|`make nonuniform widths`|number|-|None|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`radius` (`outer radius (Ring)`)|number|-|None|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|Set `make ellipse` = `1` first|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`span angle` (`theta span (Ring)`)|number|-|None|
|`start angle` (`theta start (Ring)`)|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`width`|number|-|None|
|`width 2`|number|-|Set `make nonuniform widths` = `1` first|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Sphere (`addsphere`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`detail`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`make ellipse`|number|-|None|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`radius` (`outer radius (Ring)`)|number|-|None|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|Set `make ellipse` = `1` first|
|`radius 3`|number|-|Set `make ellipse` = `1` first|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x pos` (`x`)|number|-|None|
|`y pos` (`y`)|number|-|None|
|`z pos` (`z`)|number|-|None|

### Pyramid (`addpyramid`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`bottom x span`|number|-|Available only when `scene view type` is XY or ZX|
|`bottom y span`|number|-|Available only when `scene view type` is XY or ZY|
|`bottom z span`|number|-|Available only when `scene view type` is ZY or ZX|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`top x span`|number|-|Available only when `scene view type` is XY or ZX|
|`top y span`|number|-|Available only when `scene view type` is XY or ZY|
|`top z span`|number|-|Available only when `scene view type` is ZY or ZX|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Cone (`addcone`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`bottom make ellipse`|number (0/1) or string|-|None|
|`bottom radius`|number|-|None|
|`bottom radius 2`|number|-|Set `bottom make ellipse` = `1` first|
|`detail`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`top make ellipse`|number (0/1) or string|-|None|
|`top radius`|number|-|None|
|`top radius 2`|number|-|Set `top make ellipse` = `1` first|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Linear Waveguide (`addlinearwaveguide`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`end width`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`start width`|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Arc Waveguide (`addarcwaveguide`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`detail`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`make ellipse`|number|-|None|
|`make nonuniform widths`|number|-|None|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`radius` (`outer radius (Ring)`)|number|-|None|
|`radius 2` (`outer radius 2 (Ring)`)|number|-|Set `make ellipse` = `1` first|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`span angle` (`theta span (Ring)`)|number|-|None|
|`start angle` (`theta start (Ring)`)|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`width`|number|-|None|
|`width 2`|number|-|Set `make nonuniform widths` = `1` first|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Linear Taper (`addlineartaper`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`end width`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`start width`|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Sidewall Linear (`addsidewalllinear`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`bottom width` (`base width`)|number|-|None|
|`center end x`|number|-|Available only when `scene view type` is XY|
|`center end y`|number|-|Available only when `scene view type` is ZY|
|`center end z`|number|-|Available only when `scene view type` is ZX|
|`center start x`|number|-|Available only when `scene view type` is XY|
|`center start y`|number|-|Available only when `scene view type` is ZY|
|`center start z`|number|-|Available only when `scene view type` is ZX|
|`center x pos`|number|-|Available only when `scene view type` is ZX|
|`center y pos`|number|-|Available only when `scene view type` is XY|
|`center z pos`|number|-|Available only when `scene view type` is ZY|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`sidewall angle` (`base angle`)|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Sidewall Arc (`addsidewallarc`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`bottom width` (`base width`)|number|-|None|
|`detail`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`radius` (`outer radius (Ring)`)|number|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`sidewall angle` (`base angle`)|number|-|None|
|`span angle` (`theta span (Ring)`)|number|-|None|
|`start angle` (`theta start (Ring)`)|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Sidewall Bezier (`addsidewallbezier`, `addwaveguide`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`bottom width` (`base width`)|number|-|None|
|`detail`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`poles of bezier curve` (`poles`)|matrix|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`sidewall angle` (`base angle`)|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Arc S-bend (`addarcsbend`, `addtaperedarcsbend`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`detail`|number|-|None|
|`end width`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`start width`|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Cosine S-bend (`addcosinesbend`, `addtaperedcosinesbend`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`detail`|number|-|None|
|`end width`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`start width`|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Sine S-bend (`addsinesbend`, `addtaperedsinesbend`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`detail`|number|-|None|
|`end width`|number|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`start width`|number|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Planar Solid (`addplanarsolid`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`facets`|matrix|-|Set `vertices` first|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`vertices`|matrix|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Photonic Crystal (`addphotoniccrystal`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`a`|number|-|None|
|`alpha`|number|-|None|
|`b`|number|-|None|
|`beta`|number|-|None|
|`c`|number|-|None|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`element type`|choice|`"polygon" (1), "rectangle" (2), "triangle" (3), "ellipse" (4), "circle" (5), "sector" (6), "sphere" (7), "linear waveguide" (8), "linear taper" (9), "circle ring" (10), "ellipse ring" (11), "arc waveguide" (12), "pyramid" (13), "cone" (14), "sidewall linear" (15), "sidewall arc" (16), "sidewall bezier" (17), "equation" (18), "2d polygon" (19), "2d rectangle" (20)`|None|
|`gamma`|number|-|None|
|`lattice type`|choice|`"square lattice" (1), "hexagonal lattice" (2), "custom lattice" (3)`|None|
|`name`|string|-|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x pos` (`x`)|number|-|None|
|`y pos` (`y`)|number|-|None|
|`z pos` (`z`)|number|-|None|

### Equation (`addequation`, `addcustom`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`create 3d geometry by`|choice|`"extrusion" (0), "revolution" (1)`|None|
|`detail`|number|-|None|
|`equation 1`|string|-|None|
|`equation 2`|string|-|Set `create 3d geometry by` = `"extrusion"` and `make nonsymmetric` = `1` first|
|`equation length units`|choice|`"centimeter(cm)" / "cm" (1), "meter(m)" / "m" (2), "microns(um)" / "um" (3), "millimeter(mm)" / "mm" (4), "nanometers(nm)" / "nm" (5)`|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`make nonsymmetric`|number|-|Set `create 3d geometry by` = `"extrusion"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Import (`addimportnk`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`data offset in yee cell`|number (0/1) or string|-|None|
|`data x points`|read-only|-|Read-only (determined by imported nk data)|
|`data y points`|read-only|-|Read-only (determined by imported nk data)|
|`data z points`|read-only|-|Read-only (determined by imported nk data)|
|`dx`|number (Mesh) / read-only (Import)|-|Read-only (determined by imported nk data)|
|`dy`|number (Mesh) / read-only (Import)|-|Read-only (determined by imported nk data)|
|`dz`|number (Mesh) / read-only (Import)|-|Read-only (determined by imported nk data)|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|Available only when no nk data is imported (read-only after import)|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`not uniform scaling`|number (0/1) or string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x scale`|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y scale`|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z scale`|number|-|None|
|`z span`|number|-|None|

### Surface (`addsurface`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`coefficients`|matrix|-|Set `polynomial` = `1` first|
|`conic`|number|-|None|
|`conic constant`|number|-|Set `conic` = `1` first|
|`custom`|number|-|None|
|`detail`|number|-|None|
|`equation`|string|-|Set `custom` = `1` first|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`material position`|choice|`"below surface" (1), "above surface" (2)`|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`orientation`|choice|`"s vs x,y" (1), "s vs x,z" (2), "s vs y,z" (3)`|None|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`polynomial`|number|-|None|
|`radius of curvature`|number|-|Set `conic` = `1` first|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`set undefined terms to`|choice|`"zero" (1), "maximum" (2)`|None|
|`surface units`|choice|`"meter(m)" / "m" (1), "microns(um)" / "um" (2), "nanometers(nm)" / "nm" (3)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`u0`|number|-|None|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`v0`|number|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|
|`zero plane`|choice|`"lower edge" (1), "upper edge" (2)`|None|

### 2D Rectangle (`add2drect`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`c`|number|-|None|
|`current flow direction`|choice|`"x", "y", "z"`|None|
|`enable c`|number (0/1)|-|None|
|`enable l`|number (0/1)|-|None|
|`enable r`|number (0/1)|-|None|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Read-only (not supported on 2D Rectangle)|
|`l`|number|-|None|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`r`|number|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|Available only when `scene view type` is XY or ZX|
|`x min`|number|-|Available only when `scene view type` is XY or ZX|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `scene view type` is XY or ZX|
|`y max`|number|-|Available only when `scene view type` is XY or ZY|
|`y min`|number|-|Available only when `scene view type` is XY or ZY|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `scene view type` is XY or ZY|
|`z max`|number|-|Available only when `scene view type` is ZY or ZX|
|`z min`|number|-|Available only when `scene view type` is ZY or ZX|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `scene view type` is ZY or ZX|

### 2D Polygon (`add2dpolygon`, `add2dpoly`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Read-only (not supported on 2D Polygon)|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`scene view type`|read-only|-|Read-only (determined by creation view plane)|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`vertices`|matrix|-|None|
|`x pos` (`x`)|number|-|None|
|`y pos` (`y`)|number|-|None|
|`z pos` (`z`)|number|-|None|

### General / BRep

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`index`|read-only|-|Set `material` = `"<custom defined dielectric>"` first|
|`material`|string|-|None|
|`mesh order`|number|-|Set `override mesh order` = `1` first|
|`name`|string|-|None|
|`opacity` (`alpha`)|number|-|Set `override default transparency` = `1` first|
|`override default transparency` (`override color opacity from material database`)|number|-|None|
|`override mesh order`|number (0/1) or string|-|None|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

## Groups

### Group (`addgroup`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`name`|string|-|None|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x pos` (`x`)|number|-|None|
|`y pos` (`y`)|number|-|None|
|`z pos` (`z`)|number|-|None|

### Structure Group (`addstructuregroup`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`first rotation` (`rotation 1`)|number|-|Set `first rotation axis` != `"none"` first|
|`first rotation axis` (`first axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`name`|string|-|None|
|`second rotation` (`rotation 2`)|number|-|Set `second rotation axis` != `"none"` first|
|`second rotation axis` (`second axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`setup script` (`script`)|string|-|None|
|`third rotation` (`rotation 3`)|number|-|Set `third rotation axis` != `"none"` first|
|`third rotation axis` (`third axis`)|choice|`"none" (1), "x" (2), "y" (3), "z" (4)`|None|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x pos` (`x`)|number|-|None|
|`y pos` (`y`)|number|-|None|
|`z pos` (`z`)|number|-|None|

### Assembly Group (`addassemblygroup`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`mapping`|matrix|-|None|
|`name`|string|-|None|
|`parameters`|string list|-|None|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x pos` (`x`)|number|-|None|
|`y pos` (`y`)|number|-|None|
|`z pos` (`z`)|number|-|None|

### Analysis Group (`addanalysisgroup`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`analysis script`|string|-|None|
|`name`|string|-|None|
|`setup script` (`script`)|string|-|None|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x pos` (`x`)|number|-|None|
|`y pos` (`y`)|number|-|None|
|`z pos` (`z`)|number|-|None|

## Solvers and mesh

### FDTD (3D) (`addfdtd`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|None|
|`2d`|number (0/1) or string|-|None|
|`3d`|number (0/1) or string|-|None|
|`accuracy level`|number|-|Set `mesh type` = `"auto nonuniform"` first|
|`auto scale pml parameters`|number (0/1) or string|-|None|
|`auto shutoff maximum threshold`|number|-|Set `numerical divergence` = `1` first|
|`auto shutoff ratio`|number|-|Set `early shutoff` = `1` first|
|`background index`|number|-|Set `background material` = `"<custom defined dielectric>"` first|
|`background material`|string|-|None|
|`bloch kx`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` and `using source angle` = `0` first|
|`bloch ky`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` and `using source angle` = `0` first|
|`bloch kz`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` and `using source angle` = `0` first|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`dimension`|choice|`"2d" (0), "3d" (1), "2.5d" (25)`|None|
|`dt`|read-only|-|Read-only (automatically computed from mesh and `stability factor`)|
|`early shutoff`|number|-|None|
|`extend structure through pml`|number (0/1) or string|-|None|
|`force symmetric x mesh`|number (0/1) or string|-|None|
|`force symmetric y mesh`|number (0/1) or string|-|None|
|`force symmetric z mesh`|number (0/1) or string|-|None|
|`mesh cells per wavelength at x`|number|-|Set `mesh type` = `"semi-auto nonuniform"` and `mesh x definition type` = `"mesh cells per wavelength"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh cells per wavelength at y`|number|-|Set `mesh type` = `"semi-auto nonuniform"` and `mesh y definition type` = `"mesh cells per wavelength"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh cells per wavelength at z`|number|-|Set `mesh type` = `"semi-auto nonuniform"` and `mesh z definition type` = `"mesh cells per wavelength"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh central wavelength`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh dx`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh x definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh dy`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh y definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh dz`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh z definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh grading factor x`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh x definition type` != `"number of mesh cells"` first|
|`mesh grading factor y`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh y definition type` != `"number of mesh cells"` first|
|`mesh grading factor z`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh z definition type` != `"number of mesh cells"` first|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|None|
|`mesh refinement subcells`|number|-|None|
|`mesh type`|choice|`"auto nonuniform" (1), "semi-auto nonuniform" (2), "uniform" (3)`|None|
|`mesh wavelength maximum`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh wavelength minimum`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh wavelength span`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|None|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|None|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|None|
|`min mesh size`|number|-|None|
|`name`|string|-|Read-only|
|`number of mesh cells cells x`|number|-|Set `mesh x definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells y`|number|-|Set `mesh y definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells z`|number|-|Set `mesh z definition type` = `"number of mesh cells"` first|
|`numerical divergence`|number|-|None|
|`override bandwidth for mesh generation`|number (0/1) or string|-|None|
|`per time steps`|number|-|None|
|`pml alpha`|number|-|Set `pml profile type` = `"custom"` first|
|`pml alpha polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml cells x`|number|-|Set `boundary conditions x min` or `boundary conditions x max` = `"PML"` first|
|`pml cells y`|number|-|Set `boundary conditions y min` or `boundary conditions y max` = `"PML"` first|
|`pml cells z`|number|-|Set `boundary conditions z min` or `boundary conditions z max` = `"PML"` first|
|`pml kappa`|number|-|Set `pml profile type` = `"custom"` first|
|`pml polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|None|
|`pml sigma`|number|-|Set `pml profile type` = `"custom"` first|
|`polarization`|choice|`"te" (1), "tm" (2)`|Set `dimension` != `"3d"` first|
|`real-time display of slice fields`|number (0/1) or string|-|None|
|`sample time`|number|-|Set `real-time display of slice fields` = `1` and `sample type` = `"time"` first|
|`sample time steps`|number|-|Set `real-time display of slice fields` = `1` first|
|`sample time steps match auto shutoff`|number (0/1) or string|-|Set `real-time display of slice fields` = `1` first|
|`sample type`|choice|`"step" (1), "time" (2)`|Set `real-time display of slice fields` = `1` first|
|`save thransient fields sample time`|number (0/1) or string|-|None|
|`set simulation bandwidth`|number (0/1) or string|-|None|
|`simulation central wavelength`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`simulation time`|number|-|None|
|`simulation wavelength maximum`|number|-|Set `set simulation bandwidth` = `1` first|
|`simulation wavelength minimum`|number|-|Set `set simulation bandwidth` = `1` first|
|`simulation wavelength span`|number|-|Set `set simulation bandwidth` = `1` first|
|`snap pec to yee cell boundary`|number (0/1) or string|-|None|
|`solver spatial type`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3)`|Set `dimension` != `"3d"` first|
|`stability factor`|number|-|None|
|`type`|read-only|-|Read-only|
|`use complex field fdtd`|number (0/1) or string|-|None|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|None|
|`using source angle`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` first|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### FDTD (2D) (`addfdtd`, `set('dimension','2d')`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|None|
|`2d`|number (0/1) or string|-|None|
|`3d`|number (0/1) or string|-|None|
|`accuracy level`|number|-|Set `mesh type` = `"auto nonuniform"` first|
|`auto scale pml parameters`|number (0/1) or string|-|None|
|`auto shutoff maximum threshold`|number|-|Set `numerical divergence` = `1` first|
|`auto shutoff ratio`|number|-|Set `early shutoff` = `1` first|
|`background index`|number|-|Set `background material` = `"<custom defined dielectric>"` first|
|`background material`|string|-|None|
|`bloch kx`|number|-|Set `solver spatial type` != `"2d x normal"`, at least one active boundary condition = `"Bloch"`, and `using source angle` = `0` first|
|`bloch ky`|number|-|Set `solver spatial type` != `"2d y normal"`, at least one active boundary condition = `"Bloch"`, and `using source angle` = `0` first|
|`bloch kz`|number|-|Set `solver spatial type` != `"2d z normal"`, at least one active boundary condition = `"Bloch"`, and `using source angle` = `0` first|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d x normal"` first|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d x normal"` first|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d y normal"` first|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d y normal"` first|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d z normal"` first|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d z normal"` first|
|`dimension`|choice|`"2d" (0), "3d" (1), "2.5d" (25)`|None|
|`dt`|read-only|-|Read-only (automatically computed from mesh and `stability factor`)|
|`early shutoff`|number|-|None|
|`extend structure through pml`|number (0/1) or string|-|None|
|`force symmetric x mesh`|number (0/1) or string|-|Set `solver spatial type` != `"2d x normal"` first|
|`force symmetric y mesh`|number (0/1) or string|-|Set `solver spatial type` != `"2d y normal"` first|
|`force symmetric z mesh`|number (0/1) or string|-|Set `solver spatial type` != `"2d z normal"` first|
|`mesh cells per wavelength at x`|number|-|Set `solver spatial type` != `"2d x normal"`, `mesh type` = `"semi-auto nonuniform"`, and `mesh x definition type` = `"mesh cells per wavelength"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh cells per wavelength at y`|number|-|Set `solver spatial type` != `"2d y normal"`, `mesh type` = `"semi-auto nonuniform"`, and `mesh y definition type` = `"mesh cells per wavelength"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh cells per wavelength at z`|number|-|Set `solver spatial type` != `"2d z normal"`, `mesh type` = `"semi-auto nonuniform"`, and `mesh z definition type` = `"mesh cells per wavelength"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh central wavelength`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh dx`|number|-|Set `solver spatial type` != `"2d x normal"`, `mesh type` != `"auto nonuniform"`, and `mesh x definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh dy`|number|-|Set `solver spatial type` != `"2d y normal"`, `mesh type` != `"auto nonuniform"`, and `mesh y definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh dz`|number|-|Set `solver spatial type` != `"2d z normal"`, `mesh type` != `"auto nonuniform"`, and `mesh z definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh grading factor x`|number|-|Set `solver spatial type` != `"2d x normal"`, `mesh type` != `"auto nonuniform"`, and `mesh x definition type` != `"number of mesh cells"` first|
|`mesh grading factor y`|number|-|Set `solver spatial type` != `"2d y normal"`, `mesh type` != `"auto nonuniform"`, and `mesh y definition type` != `"number of mesh cells"` first|
|`mesh grading factor z`|number|-|Set `solver spatial type` != `"2d z normal"`, `mesh type` != `"auto nonuniform"`, and `mesh z definition type` != `"number of mesh cells"` first|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|None|
|`mesh refinement subcells`|number|-|None|
|`mesh type`|choice|`"auto nonuniform" (1), "semi-auto nonuniform" (2), "uniform" (3)`|None|
|`mesh wavelength maximum`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh wavelength minimum`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh wavelength span`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|Set `solver spatial type` != `"2d x normal"` first|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|Set `solver spatial type` != `"2d y normal"` first|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|Set `solver spatial type` != `"2d z normal"` first|
|`min mesh size`|number|-|None|
|`name`|string|-|Read-only|
|`number of mesh cells cells x`|number|-|Set `solver spatial type` != `"2d x normal"` and `mesh x definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells y`|number|-|Set `solver spatial type` != `"2d y normal"` and `mesh y definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells z`|number|-|Set `solver spatial type` != `"2d z normal"` and `mesh z definition type` = `"number of mesh cells"` first|
|`numerical divergence`|number|-|None|
|`override bandwidth for mesh generation`|number (0/1) or string|-|None|
|`per time steps`|number|-|None|
|`pml alpha`|number|-|Set `pml profile type` = `"custom"` first|
|`pml alpha polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml cells x`|number|-|Set `solver spatial type` != `"2d x normal"` and `boundary conditions x min` or `boundary conditions x max` = `"PML"` first|
|`pml cells y`|number|-|Set `solver spatial type` != `"2d y normal"` and `boundary conditions y min` or `boundary conditions y max` = `"PML"` first|
|`pml cells z`|number|-|Set `solver spatial type` != `"2d z normal"` and `boundary conditions z min` or `boundary conditions z max` = `"PML"` first|
|`pml kappa`|number|-|Set `pml profile type` = `"custom"` first|
|`pml polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|None|
|`pml sigma`|number|-|Set `pml profile type` = `"custom"` first|
|`polarization`|choice|`"te" (1), "tm" (2)`|Set `dimension` != `"3d"` first|
|`real-time display of slice fields`|number (0/1) or string|-|None|
|`sample time`|number|-|Set `real-time display of slice fields` = `1` and `sample type` = `"time"` first|
|`sample time steps`|number|-|Set `real-time display of slice fields` = `1` first|
|`sample time steps match auto shutoff`|number (0/1) or string|-|Set `real-time display of slice fields` = `1` first|
|`sample type`|choice|`"step" (1), "time" (2)`|Set `real-time display of slice fields` = `1` first|
|`save thransient fields sample time`|number (0/1) or string|-|None|
|`set simulation bandwidth`|number (0/1) or string|-|None|
|`simulation central wavelength`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`simulation time`|number|-|None|
|`simulation wavelength maximum`|number|-|Set `set simulation bandwidth` = `1` first|
|`simulation wavelength minimum`|number|-|Set `set simulation bandwidth` = `1` first|
|`simulation wavelength span`|number|-|Set `set simulation bandwidth` = `1` first|
|`snap pec to yee cell boundary`|number (0/1) or string|-|None|
|`solver spatial type`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3)`|Set `dimension` != `"3d"` first|
|`stability factor`|number|-|None|
|`te`|number (0/1) or string|-|Set `dimension` != `"3d"` first|
|`tm`|number (0/1) or string|-|Set `dimension` != `"3d"` first|
|`type`|read-only|-|Read-only|
|`use complex field fdtd`|number (0/1) or string|-|None|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|None|
|`using source angle`|number|-|Set at least one active boundary condition = `"Bloch"` first|
|`x max`|number|-|Set `solver spatial type` != `"2d x normal"` first|
|`x min`|number|-|Set `solver spatial type` != `"2d x normal"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `solver spatial type` != `"2d x normal"` first|
|`y max`|number|-|Set `solver spatial type` != `"2d y normal"` first|
|`y min`|number|-|Set `solver spatial type` != `"2d y normal"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `solver spatial type` != `"2d y normal"` first|
|`z max`|number|-|Set `solver spatial type` != `"2d z normal"` first|
|`z min`|number|-|Set `solver spatial type` != `"2d z normal"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `solver spatial type` != `"2d z normal"` first|

### FDTD (2.5D) (`addfdtd`, `set('dimension','2.5d')`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|None|
|`2d`|number (0/1) or string|-|None|
|`3d`|number (0/1) or string|-|None|
|`accuracy level`|number|-|Set `mesh type` = `"auto nonuniform"` first|
|`auto scale pml parameters`|number (0/1) or string|-|None|
|`auto shutoff maximum threshold`|number|-|Set `numerical divergence` = `1` first|
|`auto shutoff ratio`|number|-|Set `early shutoff` = `1` first|
|`background index`|number|-|Set `background material` = `"<custom defined dielectric>"` first|
|`background material`|string|-|None|
|`bloch kx`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` and `using source angle` = `0` first|
|`bloch ky`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` and `using source angle` = `0` first|
|`bloch kz`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` and `using source angle` = `0` first|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`broad bandwidth`|number (0/1) or string|-|Set `dimension` = `"2.5d"` first|
|`dimension`|choice|`"2d" (0), "3d" (1), "2.5d" (25)`|None|
|`dt`|read-only|-|Read-only (automatically computed from mesh and `stability factor`)|
|`early shutoff`|number|-|None|
|`extend structure through pml`|number (0/1) or string|-|None|
|`force symmetric x mesh`|number (0/1) or string|-|None|
|`force symmetric y mesh`|number (0/1) or string|-|None|
|`force symmetric z mesh`|number (0/1) or string|-|None|
|`incident mode`|number|-|Set `dimension` = `"2.5d"` first|
|`max coefficients`|number|-|Set `dimension` = `"2.5d"` and `broad bandwidth` = `1` first|
|`mesh cells per wavelength at x`|number|-|Set `mesh type` = `"semi-auto nonuniform"` and `mesh x definition type` = `"mesh cells per wavelength"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh cells per wavelength at y`|number|-|Set `mesh type` = `"semi-auto nonuniform"` and `mesh y definition type` = `"mesh cells per wavelength"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh cells per wavelength at z`|number|-|Set `mesh type` = `"semi-auto nonuniform"` and `mesh z definition type` = `"mesh cells per wavelength"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh central wavelength`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh dx`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh x definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh dy`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh y definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh dz`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh z definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh grading factor x`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh x definition type` != `"number of mesh cells"` first|
|`mesh grading factor y`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh y definition type` != `"number of mesh cells"` first|
|`mesh grading factor z`|number|-|Set `mesh type` != `"auto nonuniform"` and `mesh z definition type` != `"number of mesh cells"` first|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|None|
|`mesh refinement subcells`|number|-|None|
|`mesh type`|choice|`"auto nonuniform" (1), "semi-auto nonuniform" (2), "uniform" (3)`|None|
|`mesh wavelength maximum`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh wavelength minimum`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh wavelength span`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|None|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|None|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|None|
|`min mesh size`|number|-|None|
|`name`|string|-|Read-only|
|`narrow bandwidth`|number (0/1) or string|-|Set `dimension` = `"2.5d"` first|
|`number of mesh cells cells x`|number|-|Set `mesh x definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells y`|number|-|Set `mesh y definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells z`|number|-|Set `mesh z definition type` = `"number of mesh cells"` first|
|`number of samples`|number|-|Set `dimension` = `"2.5d"` and `broad bandwidth` = `1` first|
|`numerical divergence`|number|-|None|
|`override bandwidth for mesh generation`|number (0/1) or string|-|None|
|`per time steps`|number|-|None|
|`pml alpha`|number|-|Set `pml profile type` = `"custom"` first|
|`pml alpha polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml cells x`|number|-|Set `boundary conditions x min` or `boundary conditions x max` = `"PML"` first|
|`pml cells y`|number|-|Set `boundary conditions y min` or `boundary conditions y max` = `"PML"` first|
|`pml cells z`|number|-|Set `boundary conditions z min` or `boundary conditions z max` = `"PML"` first|
|`pml kappa`|number|-|Set `pml profile type` = `"custom"` first|
|`pml polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|None|
|`pml sigma`|number|-|Set `pml profile type` = `"custom"` first|
|`polarization`|choice|`"te" (1), "tm" (2)`|Set `dimension` != `"3d"` first|
|`real-time display of slice fields`|number (0/1) or string|-|None|
|`sample time`|number|-|Set `real-time display of slice fields` = `1` and `sample type` = `"time"` first|
|`sample time steps`|number|-|Set `real-time display of slice fields` = `1` first|
|`sample time steps match auto shutoff`|number (0/1) or string|-|Set `real-time display of slice fields` = `1` first|
|`sample type`|choice|`"step" (1), "time" (2)`|Set `real-time display of slice fields` = `1` first|
|`save thransient fields sample time`|number (0/1) or string|-|None|
|`set simulation bandwidth`|number (0/1) or string|-|None|
|`set slab mode wavelength`|number (0/1) or string|-|Set `dimension` = `"2.5d"` first|
|`simulation central wavelength`|number|-|Set `override bandwidth for mesh generation` = `1` first|
|`simulation time`|number|-|None|
|`simulation wavelength maximum`|number|-|Set `set simulation bandwidth` = `1` first|
|`simulation wavelength minimum`|number|-|Set `set simulation bandwidth` = `1` first|
|`simulation wavelength span`|number|-|Set `set simulation bandwidth` = `1` first|
|`slab mode wavelength`|number|-|Set `dimension` = `"2.5d"` and `set slab mode wavelength` = `1` first|
|`slab mode wavelength span`|number|-|Set `dimension` = `"2.5d"` and `set slab mode wavelength` = `1` first|
|`slab x pos`|number|-|Set `dimension` = `"2.5d"` first|
|`slab y pos`|number|-|Set `dimension` = `"2.5d"` first|
|`slab z pos`|number|-|Set `dimension` = `"2.5d"` first|
|`snap pec to yee cell boundary`|number (0/1) or string|-|None|
|`solver spatial type`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3)`|Set `dimension` != `"3d"` first|
|`stability factor`|number|-|None|
|`te`|number (0/1) or string|-|Set `dimension` != `"3d"` first|
|`test position`|matrix|-|Set `dimension` = `"2.5d"` first|
|`tm`|number (0/1) or string|-|Set `dimension` != `"3d"` first|
|`tolerance`|number|-|Set `dimension` = `"2.5d"` and `broad bandwidth` = `1` first|
|`total modes`|number|-|Set `dimension` = `"2.5d"` first|
|`type`|read-only|-|Read-only|
|`use complex field fdtd`|number (0/1) or string|-|None|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|None|
|`using source angle`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` first|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### FDFD (2D) (`addfdfd`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|None|
|`2d`|number (0/1) or string|-|None|
|`3d`|number (0/1) or string|-|Read-only (FDFD does not support 3D)|
|`analystic material sampling type`|choice|`"analytic model" (1), "fit model" (2)`|None|
|`auto scale pml parameters`|number (0/1) or string|-|None|
|`background index`|number|-|Set `background material` = `"<custom defined dielectric>"` first|
|`background material`|string|-|None|
|`bloch kx`|number|-|Set `solver spatial type` != `"2d x normal"`, at least one active boundary condition = `"Bloch"`, and `using source angle` = `0` first|
|`bloch ky`|number|-|Set `solver spatial type` != `"2d y normal"`, at least one active boundary condition = `"Bloch"`, and `using source angle` = `0` first|
|`bloch kz`|number|-|Set `solver spatial type` != `"2d z normal"`, at least one active boundary condition = `"Bloch"`, and `using source angle` = `0` first|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d x normal"` first|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d x normal"` first|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d y normal"` first|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d y normal"` first|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d z normal"` first|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|Set `solver spatial type` != `"2d z normal"` first|
|`dimension`|choice|`"2d" (0), "2.5d" (25)`|None|
|`extend structure through pml`|number (0/1) or string|-|None|
|`fit central frequency`|number|-|None|
|`fit central wavelength`|number|-|None|
|`fit frequency maximum`|number|-|None|
|`fit frequency minimum`|number|-|None|
|`fit frequency span`|number|-|None|
|`fit wavelength maximum`|number|-|None|
|`fit wavelength minimum`|number|-|None|
|`fit wavelength span`|number|-|None|
|`force symmetric x mesh`|number (0/1) or string|-|Set `solver spatial type` != `"2d x normal"` first|
|`force symmetric y mesh`|number (0/1) or string|-|Set `solver spatial type` != `"2d y normal"` first|
|`force symmetric z mesh`|number (0/1) or string|-|Set `solver spatial type` != `"2d z normal"` first|
|`frequency`|number|-|None|
|`mesh dx`|number|-|Set `solver spatial type` != `"2d x normal"` and `mesh x definition type` = `"mesh size"` first|
|`mesh dy`|number|-|Set `solver spatial type` != `"2d y normal"` and `mesh y definition type` = `"mesh size"` first|
|`mesh dz`|number|-|Set `solver spatial type` != `"2d z normal"` and `mesh z definition type` = `"mesh size"` first|
|`mesh grading factor x`|number|-|Set `solver spatial type` != `"2d x normal"` first|
|`mesh grading factor y`|number|-|Set `solver spatial type` != `"2d y normal"` first|
|`mesh grading factor z`|number|-|Set `solver spatial type` != `"2d z normal"` first|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|None|
|`mesh refinement subcells`|number|-|None|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|Set `solver spatial type` != `"2d x normal"` first|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|Set `solver spatial type` != `"2d y normal"` first|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|Set `solver spatial type` != `"2d z normal"` first|
|`min mesh size`|number|-|None|
|`name`|string|-|Read-only|
|`number of mesh cells cells x`|number|-|Set `solver spatial type` != `"2d x normal"` and `mesh x definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells y`|number|-|Set `solver spatial type` != `"2d y normal"` and `mesh y definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells z`|number|-|Set `solver spatial type` != `"2d z normal"` and `mesh z definition type` = `"number of mesh cells"` first|
|`pml alpha`|number|-|Set `pml profile type` = `"custom"` first|
|`pml alpha polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml cells x`|number|-|Set `solver spatial type` != `"2d x normal"` and `boundary conditions x min` or `boundary conditions x max` = `"PML"` first|
|`pml cells y`|number|-|Set `solver spatial type` != `"2d y normal"` and `boundary conditions y min` or `boundary conditions y max` = `"PML"` first|
|`pml cells z`|number|-|Set `solver spatial type` != `"2d z normal"` and `boundary conditions z min` or `boundary conditions z max` = `"PML"` first|
|`pml kappa`|number|-|Set `pml profile type` = `"custom"` first|
|`pml polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|None|
|`pml sigma`|number|-|Set `pml profile type` = `"custom"` first|
|`polarization`|choice|`"te" (1), "tm" (2)`|None|
|`sampled material sampling type`|choice|`"linear interpolation" (1), "fit model" (2)`|None|
|`solver spatial type`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3)`|None|
|`te`|number (0/1) or string|-|None|
|`tm`|number (0/1) or string|-|None|
|`type`|read-only|-|Read-only|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|None|
|`using source angle`|number|-|Set at least one active boundary condition = `"Bloch"` first|
|`wavelength`|number|-|None|
|`x max`|number|-|Set `solver spatial type` != `"2d x normal"` first|
|`x min`|number|-|Set `solver spatial type` != `"2d x normal"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `solver spatial type` != `"2d x normal"` first|
|`y max`|number|-|Set `solver spatial type` != `"2d y normal"` first|
|`y min`|number|-|Set `solver spatial type` != `"2d y normal"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `solver spatial type` != `"2d y normal"` first|
|`z max`|number|-|Set `solver spatial type` != `"2d z normal"` first|
|`z min`|number|-|Set `solver spatial type` != `"2d z normal"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `solver spatial type` != `"2d z normal"` first|

### FDFD (2.5D) (`addfdfd`, `set('dimension','2.5d')`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`2.5d`|number (0/1) or string|-|None|
|`2d`|number (0/1) or string|-|None|
|`3d`|number (0/1) or string|-|Read-only (FDFD does not support 3D)|
|`analystic material sampling type`|choice|`"analytic model" (1), "fit model" (2)`|None|
|`auto scale pml parameters`|number (0/1) or string|-|None|
|`background index`|number|-|Set `background material` = `"<custom defined dielectric>"` first|
|`background material`|string|-|None|
|`bloch kx`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` and `using source angle` = `0` first|
|`bloch ky`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` and `using source angle` = `0` first|
|`bloch kz`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` and `using source angle` = `0` first|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "bloch" (5), "symmetric" (6), "anti-symmetric" (7)`|None|
|`broad bandwidth`|number (0/1) or string|-|Set `dimension` = `"2.5d"` first|
|`dimension`|choice|`"2d" (0), "2.5d" (25)`|None|
|`extend structure through pml`|number (0/1) or string|-|None|
|`fit central frequency`|number|-|None|
|`fit central wavelength`|number|-|None|
|`fit frequency maximum`|number|-|None|
|`fit frequency minimum`|number|-|None|
|`fit frequency span`|number|-|None|
|`fit wavelength maximum`|number|-|None|
|`fit wavelength minimum`|number|-|None|
|`fit wavelength span`|number|-|None|
|`force symmetric x mesh`|number (0/1) or string|-|None|
|`force symmetric y mesh`|number (0/1) or string|-|None|
|`force symmetric z mesh`|number (0/1) or string|-|None|
|`frequency`|number|-|None|
|`incident mode`|number|-|Set `dimension` = `"2.5d"` first|
|`max coefficients`|number|-|Set `dimension` = `"2.5d"` and `broad bandwidth` = `1` first|
|`mesh dx`|number|-|Set `mesh x definition type` = `"mesh size"` first|
|`mesh dy`|number|-|Set `mesh y definition type` = `"mesh size"` first|
|`mesh dz`|number|-|Set `mesh z definition type` = `"mesh size"` first|
|`mesh grading factor x`|number|-|None|
|`mesh grading factor y`|number|-|None|
|`mesh grading factor z`|number|-|None|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|None|
|`mesh refinement subcells`|number|-|None|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|None|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|None|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|None|
|`min mesh size`|number|-|None|
|`name`|string|-|Read-only|
|`narrow bandwidth`|number (0/1) or string|-|Set `dimension` = `"2.5d"` first|
|`number of mesh cells cells x`|number|-|Set `mesh x definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells y`|number|-|Set `mesh y definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells z`|number|-|Set `mesh z definition type` = `"number of mesh cells"` first|
|`number of samples`|number|-|Set `dimension` = `"2.5d"` and `broad bandwidth` = `1` first|
|`pml alpha`|number|-|Set `pml profile type` = `"custom"` first|
|`pml alpha polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml cells x`|number|-|Set `boundary conditions x min` or `boundary conditions x max` = `"PML"` first|
|`pml cells y`|number|-|Set `boundary conditions y min` or `boundary conditions y max` = `"PML"` first|
|`pml cells z`|number|-|Set `boundary conditions z min` or `boundary conditions z max` = `"PML"` first|
|`pml kappa`|number|-|Set `pml profile type` = `"custom"` first|
|`pml polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|None|
|`pml sigma`|number|-|Set `pml profile type` = `"custom"` first|
|`polarization`|choice|`"te" (1), "tm" (2)`|None|
|`sampled material sampling type`|choice|`"linear interpolation" (1), "fit model" (2)`|None|
|`set slab mode wavelength`|number (0/1) or string|-|Set `dimension` = `"2.5d"` first|
|`slab mode wavelength`|number|-|Set `dimension` = `"2.5d"` and `set slab mode wavelength` = `1` first|
|`slab mode wavelength span`|number|-|Set `dimension` = `"2.5d"` and `set slab mode wavelength` = `1` first|
|`slab x pos`|number|-|Set `dimension` = `"2.5d"` first|
|`slab y pos`|number|-|Set `dimension` = `"2.5d"` first|
|`slab z pos`|number|-|Set `dimension` = `"2.5d"` first|
|`solver spatial type`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3)`|None|
|`te`|number (0/1) or string|-|None|
|`test position`|matrix|-|Set `dimension` = `"2.5d"` first|
|`tm`|number (0/1) or string|-|None|
|`tolerance`|number|-|Set `dimension` = `"2.5d"` and `broad bandwidth` = `1` first|
|`total modes`|number|-|Set `dimension` = `"2.5d"` first|
|`type`|read-only|-|Read-only|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|None|
|`using source angle`|number|-|Set at least one boundary condition (`boundary conditions x/y/z min/max`) = `"Bloch"` first|
|`wavelength`|number|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### FDE (`addfde`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`add material gain to maximum tolerance gain`|number (0/1) or string|-|Set `correct backward propagating modes` = `1` first|
|`analysis type`|choice|`"model analysis" (1), "frequency sweep analysis" (2)`|Available only in Run/Analysis layout (non-Design layout)|
|`analystic material sampling type`|choice|`"analytic model" (1), "fit model" (2)`|None|
|`auto scale pml parameters`|number (0/1) or string|-|None|
|`automatically remove pml modes`|number (0/1) or string|-|None|
|`background index`|number|-|Set `background material` = `"<custom defined dielectric>"` first|
|`background material`|string|-|None|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|None|
|`calculate characteristic impedance`|number (0/1) or string|-|Read-only (currently not writable)|
|`calculate group index`|number (0/1) or string|-|None|
|`center x`|number|-|Set `calculate characteristic impedance` = `1` and `integration shape` = `"circular"` first|
|`center y`|number|-|Set `calculate characteristic impedance` = `1` and `integration shape` = `"circular"` first|
|`correct backward propagating modes`|number (0/1) or string|-|None|
|`correct backward propagating modes when pml is present`|number (0/1) or string|-|Set `correct backward propagating modes` = `1` first|
|`extend structure through pml`|number (0/1) or string|-|None|
|`fit central frequency`|number|-|None|
|`fit central wavelength`|number|-|None|
|`fit frequency maximum`|number|-|None|
|`fit frequency minimum`|number|-|None|
|`fit frequency span`|number|-|None|
|`fit wavelength maximum`|number|-|None|
|`fit wavelength minimum`|number|-|None|
|`fit wavelength span`|number|-|None|
|`force symmetric x mesh`|number (0/1) or string|-|None|
|`force symmetric y mesh`|number (0/1) or string|-|None|
|`force symmetric z mesh`|number (0/1) or string|-|None|
|`fractional wavelength offset for dispersion`|number|-|None|
|`integration shape`|choice|`"rectangular" (1), "circular" (2)`|Set `calculate characteristic impedance` = `1` first (setting `"circular"` also requires a 2D `solver spatial type`, not Linear)|
|`maximum tolerance gain`|number|-|Set `correct backward propagating modes` = `1` first|
|`mesh dx`|number|-|Set `mesh x definition type` = `"mesh size"` first|
|`mesh dy`|number|-|Set `mesh y definition type` = `"mesh size"` first|
|`mesh dz`|number|-|Set `mesh z definition type` = `"mesh size"` first|
|`mesh grading factor x`|number|-|None|
|`mesh grading factor y`|number|-|None|
|`mesh grading factor z`|number|-|None|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|None|
|`mesh refinement subcells`|number|-|None|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|None|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|None|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|None|
|`min mesh size`|number|-|None|
|`name`|string|-|Read-only|
|`number of mesh cells cells x`|number|-|Set `mesh x definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells y`|number|-|Set `mesh y definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells z`|number|-|Set `mesh z definition type` = `"number of mesh cells"` first|
|`pml alpha`|number|-|Set `pml profile type` = `"custom"` first|
|`pml alpha polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml cells x`|number|-|Set `boundary conditions x min` or `boundary conditions x max` = `"PML"` first|
|`pml cells y`|number|-|Set `boundary conditions y min` or `boundary conditions y max` = `"PML"` first|
|`pml cells z`|number|-|Set `boundary conditions z min` or `boundary conditions z max` = `"PML"` first|
|`pml kappa`|number|-|Set `pml profile type` = `"custom"` first|
|`pml polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|None|
|`pml sigma`|number|-|Set `pml profile type` = `"custom"` first|
|`polarization`|choice|`"te" (1), "tm" (2)`|None|
|`radius` (`outer radius (Ring)`)|number|-|Set `calculate characteristic impedance` = `1` and `integration shape` = `"circular"` first|
|`sampled material sampling type`|choice|`"linear interpolation" (1), "fit model" (2)`|None|
|`solver spatial type`|choice|`"linear x:y prop" (1), "linear x:z prop" (2), "linear y:x prop" (3), "linear y:z prop" (4), "linear z:x prop" (5), "linear z:y prop" (6), "2d x normal" (7), "2d y normal" (8), "2d z normal" (9)`|None|
|`threshold for pml mode removal`|number|-|None|
|`type`|read-only|-|Read-only|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`x1`|number|-|Set `calculate characteristic impedance` = `1`, `integration shape` = `"rectangular"`, and a `solver spatial type` with X active (not `"2d x normal"` or `linear y:*` / `linear z:*`) first|
|`x2`|number|-|Set `calculate characteristic impedance` = `1`, `integration shape` = `"rectangular"`, and a `solver spatial type` with X active (not `"2d x normal"` or `linear y:*` / `linear z:*`) first|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`y1`|number|-|Set `calculate characteristic impedance` = `1`, `integration shape` = `"rectangular"`, and a `solver spatial type` with Y active (not `"2d y normal"` or `linear x:*` / `linear z:*`) first|
|`y2`|number|-|Set `calculate characteristic impedance` = `1`, `integration shape` = `"rectangular"`, and a `solver spatial type` with Y active (not `"2d y normal"` or `linear x:*` / `linear z:*`) first|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|
|`z1`|number|-|Set `calculate characteristic impedance` = `1`, `integration shape` = `"rectangular"`, and a `solver spatial type` with Z active (not `"2d z normal"` or `linear x:*` / `linear y:*`) first|
|`z2`|number|-|Set `calculate characteristic impedance` = `1`, `integration shape` = `"rectangular"`, and a `solver spatial type` with Z active (not `"2d z normal"` or `linear x:*` / `linear y:*`) first|

### EME (`addeme`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`add material gain to maximum tolerance gain`|number (0/1) or string|-|Set `correct backward propagating modes` = `1` first|
|`allow custom fde settings`|number (0/1) or string|-|None|
|`analystic material sampling type`|choice|`"analytic model" (1), "fit model" (2)`|None|
|`auto scale pml parameters`|number (0/1) or string|-|None|
|`automatically remove pml modes`|number (0/1) or string|-|None|
|`background index`|number|-|Set `background material` = `"<custom defined dielectric>"` first|
|`background material`|string|-|None|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|Available only when `solver spatial type` is `"2d xy plane: y prop"`, `"2d zx plane: z prop"`, `"3d: y prop"`, or `"3d: z prop"` (X active and not propagation axis)|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|Available only when `solver spatial type` is `"2d xy plane: y prop"`, `"2d zx plane: z prop"`, `"3d: y prop"`, or `"3d: z prop"` (X active and not propagation axis)|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|Available only when `solver spatial type` is `"2d xy plane: x prop"`, `"2d yz plane: z prop"`, `"3d: x prop"`, or `"3d: z prop"` (Y active and not propagation axis)|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|Available only when `solver spatial type` is `"2d xy plane: x prop"`, `"2d yz plane: z prop"`, `"3d: x prop"`, or `"3d: z prop"` (Y active and not propagation axis)|
|`boundary conditions z max` (`bct z max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|Available only when `solver spatial type` is `"2d yz plane: y prop"`, `"2d zx plane: x prop"`, `"3d: y prop"`, or `"3d: x prop"` (Z active and not propagation axis)|
|`boundary conditions z min` (`bct z min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|Available only when `solver spatial type` is `"2d yz plane: y prop"`, `"2d zx plane: x prop"`, `"3d: y prop"`, or `"3d: x prop"` (Z active and not propagation axis)|
|`calculate group index`|number (0/1) or string|-|None|
|`cells`|array|-|None|
|`central wavelength`|number|-|None|
|`correct backward propagating modes`|number (0/1) or string|-|None|
|`correct backward propagating modes when pml is present`|number (0/1) or string|-|Set `correct backward propagating modes` = `1` first|
|`display cells`|number (0/1) or string|-|None|
|`end cell group`|array|-|None|
|`energy conservation`|choice|`"none" (1), "make passive" (2), "conserve energy" (3)`|None|
|`extend structure through pml`|number (0/1) or string|-|None|
|`fit central frequency`|number|-|None|
|`fit central wavelength`|number|-|None|
|`fit frequency maximum`|number|-|None|
|`fit frequency minimum`|number|-|None|
|`fit frequency span`|number|-|None|
|`fit wavelength maximum`|number|-|None|
|`fit wavelength minimum`|number|-|None|
|`fit wavelength span`|number|-|None|
|`force symmetric x mesh`|number (0/1) or string|-|Available only when `solver spatial type` is not a 2D YZ plane (X active)|
|`force symmetric y mesh`|number (0/1) or string|-|Available only when `solver spatial type` is not a 2D ZX plane (Y active)|
|`force symmetric z mesh`|number (0/1) or string|-|Available only when `solver spatial type` is not a 2D XY plane (Z active)|
|`fractional wavelength offset for dispersion`|number|-|None|
|`group spans`|array|-|None|
|`maximum tolerance gain`|number|-|Set `correct backward propagating modes` = `1` first|
|`mesh dx`|number|-|Set `mesh x definition type` = `"mesh size"` first and `solver spatial type` must have X active and not propagation axis|
|`mesh dy`|number|-|Set `mesh y definition type` = `"mesh size"` first and `solver spatial type` must have Y active and not propagation axis|
|`mesh dz`|number|-|Set `mesh z definition type` = `"mesh size"` first and `solver spatial type` must have Z active and not propagation axis|
|`mesh grading factor x`|number|-|Available only when `solver spatial type` has X active and not propagation axis|
|`mesh grading factor y`|number|-|Available only when `solver spatial type` has Y active and not propagation axis|
|`mesh grading factor z`|number|-|Available only when `solver spatial type` has Z active and not propagation axis|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|None|
|`mesh refinement subcells`|number|-|None|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|Available only when `solver spatial type` has X active and not propagation axis|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|Available only when `solver spatial type` has Y active and not propagation axis|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|Available only when `solver spatial type` has Z active and not propagation axis|
|`min mesh size`|number|-|None|
|`modes`|array|-|None|
|`name`|string|-|Read-only|
|`number of cell groups`|number|-|None|
|`number of mesh cells cells x`|number|-|Set `mesh x definition type` = `"number of mesh cells"` first and `solver spatial type` must have X active and not propagation axis|
|`number of mesh cells cells y`|number|-|Set `mesh y definition type` = `"number of mesh cells"` first and `solver spatial type` must have Y active and not propagation axis|
|`number of mesh cells cells z`|number|-|Set `mesh z definition type` = `"number of mesh cells"` first and `solver spatial type` must have Z active and not propagation axis|
|`number of modes`|number|-|None|
|`number of periodic groups`|number|-|None|
|`periods`|array|-|None|
|`pml alpha`|number|-|Set `pml profile type` = `"custom"` first|
|`pml alpha polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml cells x`|number|-|Set `boundary conditions x min` or `boundary conditions x max` = `"PML"` first and `solver spatial type` must have X active and not propagation axis|
|`pml cells y`|number|-|Set `boundary conditions y min` or `boundary conditions y max` = `"PML"` first and `solver spatial type` must have Y active and not propagation axis|
|`pml cells z`|number|-|Set `boundary conditions z min` or `boundary conditions z max` = `"PML"` first and `solver spatial type` must have Z active and not propagation axis|
|`pml kappa`|number|-|Set `pml profile type` = `"custom"` first|
|`pml polynomial`|number|-|Set `pml profile type` = `"custom"` first|
|`pml profile type`|choice|`"standard" (0), "stabilized" (1), "custom" (2)`|None|
|`pml sigma`|number|-|Set `pml profile type` = `"custom"` first|
|`polarization`|choice|`"te" (1), "tm" (2)`|None|
|`sampled material sampling type`|choice|`"linear interpolation" (1), "fit model" (2)`|None|
|`solver spatial type`|choice|`"2d xy plane: x prop" (1), "2d xy plane: y prop" (2), "2d yz plane: y prop" (3), "2d yz plane: z prop" (4), "2d zx plane: z prop" (5), "2d zx plane: x prop" (6), "3d: x prop" (7), "3d: y prop" (8), "3d: z prop" (9)`|None|
|`start`|read-only|-|Read-only|
|`start cell group`|array|-|None|
|`stop`|read-only|-|Read-only|
|`te`|number (0/1) or string|-|Available only when `solver spatial type` is a 2D plane|
|`threshold for pml mode removal`|number|-|Settable only for FDE solver; read-only for EME|
|`tm`|number (0/1) or string|-|Available only when `solver spatial type` is a 2D plane|
|`tolerance 1`|number|-|None|
|`tolerance 2`|number|-|None|
|`tolerance 3`|number|-|None|
|`type`|read-only|-|Read-only|
|`use geometric volume fraction method for mesh conformal`|number (0/1) or string|-|None|
|`x max`|number|-|Available only when `solver spatial type` has X active and not propagation axis|
|`x min`|number|-|Available only when `solver spatial type` is not a 2D YZ plane (X active)|
|`x pos` (`x`)|number|-|Available only when `solver spatial type` is not X-propagation|
|`x span`|number|-|Available only when `solver spatial type` has X active and not propagation axis|
|`y max`|number|-|Available only when `solver spatial type` has Y active and not propagation axis|
|`y min`|number|-|Available only when `solver spatial type` is not a 2D ZX plane (Y active)|
|`y pos` (`y`)|number|-|Available only when `solver spatial type` is not Y-propagation|
|`y span`|number|-|Available only when `solver spatial type` has Y active and not propagation axis|
|`z max`|number|-|Available only when `solver spatial type` has Z active and not propagation axis|
|`z min`|number|-|Available only when `solver spatial type` is not a 2D XY plane (Z active)|
|`z pos` (`z`)|number|-|Available only when `solver spatial type` is not Z-propagation|
|`z span`|number|-|Available only when `solver spatial type` has Z active and not propagation axis|

### RCWA (`addrcwa`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`angle phi`|number|-|None|
|`angle theta`|number|-|None|
|`background index`|number|-|Set `background material` = `"<custom defined dielectric>"` first|
|`background material`|string|-|None|
|`central frequency`|number|-|None|
|`central wavelength`|number|-|None|
|`effective simulation region max`|read-only|-|Read-only|
|`effective simulation region span`|read-only|-|Read-only|
|`fit analytic materials`|number (0/1) or string|-|Set `fit materials with multi-coefficient model` = `1` first|
|`fit materials with multi-coefficient model`|number (0/1) or string|-|None|
|`fit sampled materials`|number (0/1) or string|-|Set `fit materials with multi-coefficient model` = `1` first|
|`frequency span`|number|-|None|
|`incident angle`|choice|`"single" (1), "table" (2), "range" (3)`|None|
|`incident angle table`|matrix|-|None|
|`interface absolute positions`|array|-|None|
|`interface position`|choice|`"absolute" (1), "reference" (2)`|None|
|`interface reference positions`|array|-|None|
|`k vectors domain`|choice|`"circular" (1), "rectangular" (2)`|None|
|`lattice vector angle`|number|-|None|
|`layer repetition`|choice|`"none" / "no repetition" (1), "multiple" (2), "thickness" (3)`|None|
|`layer repetition end interface`|array|-|None|
|`layer repetition multiple`|array|-|None|
|`layer repetition start interface`|array|-|None|
|`layer repetition thickness`|array|-|None|
|`materials central frequency`|number|-|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials central wavelength`|number|-|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials frequency maximum`|number|-|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials frequency minimum`|number|-|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials frequency span`|number|-|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials wavelength maximum`|number|-|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials wavelength minimum`|number|-|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`materials wavelength span`|number|-|Set `fit materials with multi-coefficient model` = `1` and `override materials frequency range` = `1` first|
|`max number k vectors`|number|-|None|
|`max number ku`|number|-|Set `k vectors domain` = `"rectangular"` first and the u-axis must be active for the current `propagation axis` and `simulation region`|
|`max number kv`|number|-|Set `k vectors domain` = `"rectangular"` first and the v-axis must be active for the current `propagation axis` and `simulation region`|
|`maximum frequency`|number|-|None|
|`maximum phi`|number|-|None|
|`maximum theta`|number|-|None|
|`maximum wavelength`|number|-|None|
|`mesh dx`|number|-|Set `simulation region` != `"2d x normal"` and `mesh x definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh dy`|number|-|Set `simulation region` != `"2d y normal"` and `mesh y definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh dz`|number|-|Set `simulation region` != `"2d z normal"` and `mesh z definition type` = `"mesh size"` or `"mesh size and mesh cells per wavelength"` first|
|`mesh grading factor x`|number|-|Set `simulation region` != `"2d x normal"` and `mesh x definition type` != `"number of mesh cells"` first|
|`mesh grading factor y`|number|-|Set `simulation region` != `"2d y normal"` and `mesh y definition type` != `"number of mesh cells"` first|
|`mesh grading factor z`|number|-|Set `simulation region` != `"2d z normal"` and `mesh z definition type` != `"number of mesh cells"` first|
|`mesh refinement`|choice|`"staircase" (1), "conformal variant vp-ep 0" (2), "conformal variant vp-ep 1" (3), "conformal variant v-ep" (4), "conformal variant yu mittra 1" (5), "conformal variant yu mittra 2" (6)`|None|
|`mesh type`|choice|`"auto" (1), "custom" (2)`|None|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|Set `simulation region` != `"2d x normal"` first|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|Set `simulation region` != `"2d y normal"` first|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2), "number cells per wavelength" (3)`|Set `simulation region` != `"2d z normal"` first|
|`min mesh size`|number|-|None|
|`minimum frequency`|number|-|None|
|`minimum phi`|number|-|None|
|`minimum theta`|number|-|None|
|`minimum wavelength`|number|-|None|
|`name`|string|-|Read-only|
|`number of mesh cells cells x`|number|-|Set `simulation region` != `"2d x normal"` and `mesh x definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells y`|number|-|Set `simulation region` != `"2d y normal"` and `mesh y definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells z`|number|-|Set `simulation region` != `"2d z normal"` and `mesh z definition type` = `"number of mesh cells"` first|
|`override materials frequency range`|number (0/1) or string|-|Set `fit materials with multi-coefficient model` = `1` first|
|`phi points`|number|-|None|
|`propagation axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`propagation direction`|choice|`"forward" (1), "backward" (2), "both" (3)`|None|
|`report field amplitudes`|number (0/1) or string|-|None|
|`report grating characterization`|number (0/1) or string|-|None|
|`report grating orders`|number (0/1) or string|-|None|
|`report grating power`|number (0/1) or string|-|None|
|`report index`|number (0/1) or string|-|None|
|`report mode amplitudes`|read-only|-|Read-only (currently not writable)|
|`report tangent vector field`|read-only|-|Read-only (currently not writable)|
|`simulation region`|choice|`"2d x normal" (1), "2d y normal" (2), "2d z normal" (3), "3d" (4)`|When setting a 2D plane, its normal axis must not equal `propagation axis`|
|`theta points`|number|-|None|
|`theta spacing`|choice|`"linear" (1), "cosine" (2)`|None|
|`type`|read-only|-|Read-only|
|`use li factorization`|number (0/1) or string|-|Available only when `simulation region` != `"3d"`|
|`use tangent vector field`|read-only|-|Read-only (currently not writable)|
|`use wavelength spacing`|number (0/1) or string|-|None|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|None|
|`wavelength span`|number|-|None|
|`x max`|number|-|Set `simulation region` != `"2d x normal"` first|
|`x min`|number|-|Set `simulation region` != `"2d x normal"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `simulation region` != `"2d x normal"` first|
|`y max`|number|-|Set `simulation region` != `"2d y normal"` first|
|`y min`|number|-|Set `simulation region` != `"2d y normal"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `simulation region` != `"2d y normal"` first|
|`z max`|number|-|Set `simulation region` != `"2d z normal"` first|
|`z min`|number|-|Set `simulation region` != `"2d z normal"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `simulation region` != `"2d z normal"` first|

### FDCharge (`addfdcharge`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`background index`|number|-|Set `background material` = `"<custom defined dielectric>"` first|
|`background material`|string|-|None|
|`dimension`|choice|`"2d x normal" (0), "2d y normal" (1), "2d z normal" (2)`|None|
|`error control`|number|-|None|
|`iteration limit`|number|-|None|
|`mesh dx`|number|-|Set `mesh x definition type` = `"mesh size"` first|
|`mesh dy`|number|-|Set `mesh y definition type` = `"mesh size"` first|
|`mesh dz`|number|-|Set `mesh z definition type` = `"mesh size"` first|
|`mesh grading factor x`|number|-|None|
|`mesh grading factor y`|number|-|None|
|`mesh grading factor z`|number|-|None|
|`mesh x definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|None|
|`mesh y definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|None|
|`mesh z definition type`|choice|`"mesh size" (1), "number of mesh cells" (2)`|None|
|`min mesh size`|number|-|None|
|`name`|string|-|Read-only|
|`norm length`|number|-|None|
|`number of mesh cells cells x`|number|-|Set `mesh x definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells y`|number|-|Set `mesh y definition type` = `"number of mesh cells"` first|
|`number of mesh cells cells z`|number|-|Set `mesh z definition type` = `"number of mesh cells"` first|
|`shutter toff`|number|-|Set `solver mode` = `"transient"` (i.e. != `"dc"`) first|
|`shutter ton`|number|-|Set `solver mode` = `"transient"` (i.e. != `"dc"`) first|
|`shutter tslew`|number|-|Set `solver mode` = `"transient"` (i.e. != `"dc"`) first|
|`shuttermode`|choice|`"on" (1), "step on" (2), "step off" (3), "pulse on" (4), "pulse off" (5)`|None|
|`solver dimension`|choice|`0 (Point), 1 (LinearX), 2 (LinearY), 3 (LinearZ), 4 (2DXNormal), 5 (2DYNormal), 6 (2DZNormal), 7 (3D)`|None|
|`solver mode`|choice|`"steady state" / "dc" (0), "transient" (1)`|None|
|`temperature`|number|-|None|
|`timestep`|number|-|Set `solver mode` = `"transient"` (i.e. != `"dc"`) first|
|`totaltime`|number|-|Set `solver mode` = `"transient"` (i.e. != `"dc"`) first|
|`type`|read-only|-|Read-only|
|`wavelength`|number|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Mesh (`addmesh`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`buffer`|number|-|Set `geometry type` = `"base on a structure"` first|
|`customized mesh type`|choice|`"maximum mesh size" (0), "equivalent index" (1, FDTD/RCWA), "mesh multiplier" (1, FDE/EME/FDFD/FDCharge)`|None|
|`dx`|number (Mesh) / read-only (Import)|-|Set `customized mesh type` = `"maximum mesh size"` and `override x-axis mesh` = `1` first|
|`dy`|number (Mesh) / read-only (Import)|-|Set `customized mesh type` = `"maximum mesh size"` and `override y-axis mesh` = `1` first|
|`dz`|number (Mesh) / read-only (Import)|-|Set `customized mesh type` = `"maximum mesh size"` and `override z-axis mesh` = `1` first|
|`equivalent index x`|number|-|Set `customized mesh type` = `"equivalent index"` and `override x-axis mesh` = `1` first (FDTD / RCWA solvers only)|
|`equivalent index y`|number|-|Set `customized mesh type` = `"equivalent index"` and `override y-axis mesh` = `1` first (FDTD / RCWA solvers only)|
|`equivalent index z`|number|-|Set `customized mesh type` = `"equivalent index"` and `override z-axis mesh` = `1` first (FDTD / RCWA solvers only)|
|`geometry type`|choice|`"directly defined" (0), "base on a structure" (1)`|None|
|`mesh multiplier x`|number|-|Set `customized mesh type` = `"mesh multiplier"` and `override x-axis mesh` = `1` first (FDE / EME / FDFD / FDCharge solvers only)|
|`mesh multiplier y`|number|-|Set `customized mesh type` = `"mesh multiplier"` and `override y-axis mesh` = `1` first (FDE / EME / FDFD / FDCharge solvers only)|
|`mesh multiplier z`|number|-|Set `customized mesh type` = `"mesh multiplier"` and `override z-axis mesh` = `1` first (FDE / EME / FDFD / FDCharge solvers only)|
|`name`|string|-|None|
|`override x-axis mesh`|number|-|None|
|`override y-axis mesh`|number|-|None|
|`override z-axis mesh`|number|-|None|
|`structure`|string|-|Set `geometry type` = `"base on a structure"` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

## Sources

### DipoleSource, 3D solver (`adddipole`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`dipole type`|choice|`"electric" (1), "magnetic" (2)`|None|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`phase shift`|number|-|None|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|None|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|Read-only for dipole sources|
|`x min`|number|-|Read-only for dipole sources|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Read-only for dipole sources|
|`y max`|number|-|Read-only for dipole sources|
|`y min`|number|-|Read-only for dipole sources|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Read-only for dipole sources|
|`z max`|number|-|Read-only for dipole sources|
|`z min`|number|-|Read-only for dipole sources|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Read-only for dipole sources|

### DipoleSource, 2D or 2.5D solver (`adddipole`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`dipole type`|choice|`"electric" (1), "magnetic" (2)`|None|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`phase shift`|number|-|None|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|Read-only for dipole sources|
|`x min`|number|-|Read-only for dipole sources|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Read-only for dipole sources|
|`y max`|number|-|Read-only for dipole sources|
|`y min`|number|-|Read-only for dipole sources|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Read-only for dipole sources|
|`z max`|number|-|Read-only for dipole sources|
|`z min`|number|-|Read-only for dipole sources|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Read-only for dipole sources|

### PlaneSource, 3D solver (`addplane`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`elliptically orientation angle`|number|-|Set `global polarization` = `1` and `polarization type` = `"Left Elliptically"` or `"Right Elliptically"` first|
|`elliptically u`|number|-|Set `global polarization` = `1` and `polarization type` = `"Left Elliptically"` or `"Right Elliptically"` first|
|`elliptically v`|number|-|Set `global polarization` = `1` and `polarization type` = `"Left Elliptically"` or `"Right Elliptically"` first|
|`frequency points`|number|-|Set `multi-frequency field` = `1` first|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`global polarization`|number (0/1) or string|-|None|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|Set `global polarization` = `1` and `polarization type` = `"Linearly"` first|
|`local polarization`|number (0/1) or string|-|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`multi-frequency field`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`order 1`|number|-|Set `local polarization` = `1` and `polarization type` = `"Radially"`, `"Azimuthally"`, or `"Vortex"` first|
|`order 2`|number|-|Set `local polarization` = `1` and `polarization type` = `"Radially"`, `"Azimuthally"`, or `"Vortex"` first|
|`phase shift`|number|-|None|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|None|
|`polarization type`|choice|`Global: "Linearly" (1), "Left Circularly" (2), "Right Circularly" (3), "Left Elliptically" (4), "Right Elliptically" (5); Local: "Radially" (1), "Azimuthally" (2), "Vortex" (3), "Random" (4)`|Available only when `global polarization` = `1` (for global types) or `local polarization` = `1` (for local types)|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`user's polarization`|number (0/1) or string|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|Set `incident axis` != `"x"` first|
|`x min`|number|-|Set `incident axis` != `"x"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `incident axis` != `"x"` first|
|`y max`|number|-|Set `incident axis` != `"y"` first|
|`y min`|number|-|Set `incident axis` != `"y"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `incident axis` != `"y"` first|
|`z max`|number|-|Set `incident axis` != `"z"` first|
|`z min`|number|-|Set `incident axis` != `"z"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `incident axis` != `"z"` first|

### PlaneSource, 2D or 2.5D solver (`addplane`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`frequency points`|number|-|Set `multi-frequency field` = `1` first|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`multi-frequency field`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`phase shift`|number|-|None|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|Set `incident axis` != `"x"` first|
|`x min`|number|-|Set `incident axis` != `"x"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `incident axis` != `"x"` first|
|`y max`|number|-|Set `incident axis` != `"y"` first|
|`y min`|number|-|Set `incident axis` != `"y"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `incident axis` != `"y"` first|
|`z max`|number|-|Set `incident axis` != `"z"` first|
|`z min`|number|-|Set `incident axis` != `"z"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `incident axis` != `"z"` first|

### TFSFSource, 3D solver (`addtfsf`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`phase shift`|number|-|None|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|None|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### TFSFSource, 2D or 2.5D solver (`addtfsf`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|Read-only (only available in 3D solver)|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`phase shift`|number|-|None|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### ModeSource, 3D solver (`addmodesource`, `addmode`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|None|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`automatically remove pml modes`|number (0/1) or string|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|Set `bent waveguide` = `1` first|
|`bend location x`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` (or `1`) first|
|`bend location y`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` (or `1`) first|
|`bend location z`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` (or `1`) first|
|`bend orientation`|number|-|Set `bent waveguide` = `1` first|
|`bend radius`|number|-|Set `bent waveguide` = `1` first|
|`bend waveguide width`|number|-|Set `bent waveguide` = `1` first|
|`bent waveguide`|number (0/1) or string|-|None|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`frequency points`|number|-|Set `multi-frequency field` = `1` first|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`guess value`|number|-|Set `use max refractive index` = `0` first|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`incident mode`|number|-|None|
|`material sampling type`|number (0/1) or string|-|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|None|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`multi-frequency field`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`number of trial modes`|number|-|None|
|`phase shift`|number|-|None|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|None|
|`pml cells x1` (`pml cells x min`)|number|-|None|
|`pml cells x2` (`pml cells x max`)|number|-|None|
|`pml cells y1` (`pml cells y min`)|number|-|None|
|`pml cells y2` (`pml cells y max`)|number|-|None|
|`pml cells z1` (`pml cells z min`)|number|-|None|
|`pml cells z2` (`pml cells z max`)|number|-|None|
|`pml kappa`|number|-|Set `advanced pml settings` != `0` first|
|`pml polynomial`|number|-|Set `advanced pml settings` != `0` first|
|`pml sigma`|number|-|Set `advanced pml settings` != `0` first|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`rotation offset`|number|-|None|
|`threshold for pml mode removal`|number|-|Set `automatically remove pml modes` = `1` first|
|`total mode`|number|-|None|
|`type`|read-only|-|Read-only|
|`use max refractive index`|number (0/1) or string|-|None|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|Set `incident axis` != `"x"` first|
|`x min`|number|-|Set `incident axis` != `"x"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `incident axis` != `"x"` first|
|`y max`|number|-|Set `incident axis` != `"y"` first|
|`y min`|number|-|Set `incident axis` != `"y"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `incident axis` != `"y"` first|
|`z max`|number|-|Set `incident axis` != `"z"` first|
|`z min`|number|-|Set `incident axis` != `"z"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `incident axis` != `"z"` first|

### ModeSource, 2D or 2.5D solver (`addmodesource`, `addmode`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|None|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`automatically remove pml modes`|number (0/1) or string|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|Set `bent waveguide` = `1` first|
|`bend location x`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` (or `1`) first|
|`bend location y`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` (or `1`) first|
|`bend location z`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` (or `1`) first|
|`bend orientation`|number|-|Set `bent waveguide` = `1` first|
|`bend radius`|number|-|Set `bent waveguide` = `1` first|
|`bend waveguide width`|number|-|Set `bent waveguide` = `1` first|
|`bent waveguide`|number (0/1) or string|-|None|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`frequency points`|number|-|Set `multi-frequency field` = `1` first|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`guess value`|number|-|Set `use max refractive index` = `0` first|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`incident mode`|number|-|None|
|`material sampling type`|number (0/1) or string|-|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|None|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`multi-frequency field`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`number of trial modes`|number|-|None|
|`phase shift`|number|-|None|
|`pml cells x1` (`pml cells x min`)|number|-|None|
|`pml cells x2` (`pml cells x max`)|number|-|None|
|`pml cells y1` (`pml cells y min`)|number|-|None|
|`pml cells y2` (`pml cells y max`)|number|-|None|
|`pml cells z1` (`pml cells z min`)|number|-|None|
|`pml cells z2` (`pml cells z max`)|number|-|None|
|`pml kappa`|number|-|Set `advanced pml settings` != `0` first|
|`pml polynomial`|number|-|Set `advanced pml settings` != `0` first|
|`pml sigma`|number|-|Set `advanced pml settings` != `0` first|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`rotation offset`|number|-|None|
|`threshold for pml mode removal`|number|-|Set `automatically remove pml modes` = `1` first|
|`total mode`|number|-|None|
|`type`|read-only|-|Read-only|
|`use max refractive index`|number (0/1) or string|-|None|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|Set `incident axis` != `"x"` first|
|`x min`|number|-|Set `incident axis` != `"x"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `incident axis` != `"x"` first|
|`y max`|number|-|Set `incident axis` != `"y"` first|
|`y min`|number|-|Set `incident axis` != `"y"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `incident axis` != `"y"` first|
|`z max`|number|-|Set `incident axis` != `"z"` first|
|`z min`|number|-|Set `incident axis` != `"z"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `incident axis` != `"z"` first|

### GaussianSource, 3D solver (`addgaussian`, `addgaussiansource`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`distance from focus`|number|-|Set `use thin lens` = `1` (or `use scalar approximation` = `0`) first|
|`distance from waist`|number|-|Set `use scalar approximation` = `1` (or `use thin lens` = `0`) first|
|`elliptically orientation angle`|number|-|Set `global polarization` = `1` and `polarization type` = `"Left Elliptically"` or `"Right Elliptically"` first|
|`elliptically u`|number|-|Set `global polarization` = `1` and `polarization type` = `"Left Elliptically"` or `"Right Elliptically"` first|
|`elliptically v`|number|-|Set `global polarization` = `1` and `polarization type` = `"Left Elliptically"` or `"Right Elliptically"` first|
|`frequency points`|number|-|Set `multi-frequency field` = `1` first|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`global polarization`|number (0/1) or string|-|None|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|Set `global polarization` = `1` and `polarization type` = `"Linearly"` first|
|`local polarization`|number (0/1) or string|-|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`multi-frequency field`|number (0/1) or string|-|None|
|`na`|number|-|Set `use thin lens` = `1` (or `use scalar approximation` = `0`) first|
|`name`|string|-|None|
|`number of plane waves`|number|-|Set `use thin lens` = `1` (or `use scalar approximation` = `0`) first|
|`offset from center`|number|-|Set `use scalar approximation` = `1` (or `use thin lens` = `0`) first|
|`order 1`|number|-|Set `local polarization` = `1` and `polarization type` = `"Radially"`, `"Azimuthally"`, or `"Vortex"` first|
|`order 2`|number|-|Set `local polarization` = `1` and `polarization type` = `"Radially"`, `"Azimuthally"`, or `"Vortex"` first|
|`phase shift`|number|-|None|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|None|
|`polarization type`|choice|`Global: "Linearly" (1), "Left Circularly" (2), "Right Circularly" (3), "Left Elliptically" (4), "Right Elliptically" (5); Local: "Radially" (1), "Azimuthally" (2), "Vortex" (3), "Random" (4)`|Available only when `global polarization` = `1` (for global types) or `local polarization` = `1` (for local types)|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`use scalar approximation`|number (0/1) or string|-|None|
|`use thin lens`|number (0/1) or string|-|None|
|`user's polarization`|number (0/1) or string|-|None|
|`waist width`|number|-|Set `use scalar approximation` = `1` (or `use thin lens` = `0`) first|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|Set `incident axis` != `"x"` first|
|`x min`|number|-|Set `incident axis` != `"x"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `incident axis` != `"x"` first|
|`y max`|number|-|Set `incident axis` != `"y"` first|
|`y min`|number|-|Set `incident axis` != `"y"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `incident axis` != `"y"` first|
|`z max`|number|-|Set `incident axis` != `"z"` first|
|`z min`|number|-|Set `incident axis` != `"z"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `incident axis` != `"z"` first|

### GaussianSource, 2D or 2.5D solver (`addgaussian`, `addgaussiansource`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`distance from focus`|number|-|Set `use thin lens` = `1` (or `use scalar approximation` = `0`) first|
|`distance from waist`|number|-|Set `use scalar approximation` = `1` (or `use thin lens` = `0`) first|
|`frequency points`|number|-|Set `multi-frequency field` = `1` first|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`multi-frequency field`|number (0/1) or string|-|None|
|`na`|number|-|Set `use thin lens` = `1` (or `use scalar approximation` = `0`) first|
|`name`|string|-|None|
|`number of plane waves`|number|-|Set `use thin lens` = `1` (or `use scalar approximation` = `0`) first|
|`offset from center`|number|-|Set `use scalar approximation` = `1` (or `use thin lens` = `0`) first|
|`phase shift`|number|-|None|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`use scalar approximation`|number (0/1) or string|-|None|
|`use thin lens`|number (0/1) or string|-|None|
|`waist width`|number|-|Set `use scalar approximation` = `1` (or `use thin lens` = `0`) first|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|Set `incident axis` != `"x"` first|
|`x min`|number|-|Set `incident axis` != `"x"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `incident axis` != `"x"` first|
|`y max`|number|-|Set `incident axis` != `"y"` first|
|`y min`|number|-|Set `incident axis` != `"y"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `incident axis` != `"y"` first|
|`z max`|number|-|Set `incident axis` != `"z"` first|
|`z min`|number|-|Set `incident axis` != `"z"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `incident axis` != `"z"` first|

### ImportSource, 3D solver (`addimportsource`, `addimportedsource`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|Read-only (not supported for import sources)|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`finite-difference type`|choice|`"central finite difference" (1), "yeecell-based finite difference" (2)`|None|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`imported data from path`|string|-|None|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|Available only before field data is imported (while `IsEmptyImportDM()` is true)|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|Read-only (not yet supported)|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`phase shift`|number|-|None|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|Read-only (not supported for import sources)|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|Set `incident axis` != `"x"` first and available only before field data is imported|
|`x min`|number|-|Set `incident axis` != `"x"` first and available only before field data is imported|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `incident axis` != `"x"` first and available only before field data is imported|
|`y max`|number|-|Set `incident axis` != `"y"` first and available only before field data is imported|
|`y min`|number|-|Set `incident axis` != `"y"` first and available only before field data is imported|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `incident axis` != `"y"` first and available only before field data is imported|
|`z max`|number|-|Set `incident axis` != `"z"` first and available only before field data is imported|
|`z min`|number|-|Set `incident axis` != `"z"` first and available only before field data is imported|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `incident axis` != `"z"` first and available only before field data is imported|

### ImportSource, 2D or 2.5D solver (`addimportsource`, `addimportedsource`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|Read-only (not supported for import sources)|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`), `modulated gaussian wave` = `1`, and `pulse type` = `"broadband"` (or `2`) first|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) first|
|`continuous wave`|number (0/1) or string|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`finite-difference type`|choice|`"central finite difference" (1), "yeecell-based finite difference" (2)`|None|
|`frequency/time domain`|choice|`"wavelength(frequency domain)" (1), "time domain" (2)`|None|
|`imported data from path`|string|-|None|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|Available only before field data is imported (while `IsEmptyImportDM()` is true)|
|`linearly polarization` (`linearly polarization angle`, `polarization`, `polarization angle`)|number|-|Read-only (not yet supported)|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`modulated gaussian wave`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`phase shift`|number|-|None|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` (or `2`) and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` (or `1`) and `modulated gaussian wave` = `1` first|
|`x max`|number|-|Set `incident axis` != `"x"` first and available only before field data is imported|
|`x min`|number|-|Set `incident axis` != `"x"` first and available only before field data is imported|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `incident axis` != `"x"` first and available only before field data is imported|
|`y max`|number|-|Set `incident axis` != `"y"` first and available only before field data is imported|
|`y min`|number|-|Set `incident axis` != `"y"` first and available only before field data is imported|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `incident axis` != `"y"` first and available only before field data is imported|
|`z max`|number|-|Set `incident axis` != `"z"` first and available only before field data is imported|
|`z min`|number|-|Set `incident axis` != `"z"` first and available only before field data is imported|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `incident axis` != `"z"` first and available only before field data is imported|

## Ports

### Port Group, 3D or 2.5D solver (`addportgroup`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`as source port`|string|-|None|
|`as source port id`|number|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` and `modulated gaussian wave` = `1` and `pulse type` = `"broadband"` first|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` first|
|`incident mode id`|number|-|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` and `modulated gaussian wave` = `1` first|
|`min sampling per cycle`|number|-|None|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` and `modulated gaussian wave` = `1` first|
|`name`|string|-|None|
|`per # of dx`|number|-|Available only when the object's internal `spatial_type` spans X (not `SpatialPoint` / `SpatialLinearY` / `SpatialLinearZ` / `Spatial2DXNormal`)|
|`per # of dy`|number|-|Available only when the object's internal `spatial_type` spans Y (not `SpatialPoint` / `SpatialLinearX` / `SpatialLinearZ` / `Spatial2DYNormal`)|
|`per # of dz`|number|-|Available only when the object's internal `spatial_type` spans Z (not `SpatialPoint` / `SpatialLinearX` / `SpatialLinearY` / `Spatial2DZNormal`)|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` and `modulated gaussian wave` = `1` first|

### Port Group, 2D solver (`addportgroup`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`as source port`|string|-|None|
|`as source port id`|number|-|None|
|`bandwidth`|number|-|Set `frequency/time domain` = `"time domain"` and `modulated gaussian wave` = `1` and `pulse type` = `"broadband"` first|
|`central frequency`|number|-|Set `frequency/time domain` = `"time domain"` first|
|`central wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` first|
|`incident mode id`|number|-|None|
|`maximum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` and `modulated gaussian wave` = `1` first|
|`min sampling per cycle`|number|-|None|
|`minimum wavelength`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` and `modulated gaussian wave` = `1` first|
|`name`|string|-|None|
|`per # of dx`|number|-|Available only when the object's internal `spatial_type` spans X (not `SpatialPoint` / `SpatialLinearY` / `SpatialLinearZ` / `Spatial2DXNormal`)|
|`per # of dz`|number|-|Available only when the object's internal `spatial_type` spans Z (not `SpatialPoint` / `SpatialLinearX` / `SpatialLinearY` / `Spatial2DZNormal`)|
|`pulse offset`|number|-|Set `frequency/time domain` = `"time domain"` and `modulated gaussian wave` = `1` first|
|`pulse type`|choice|`"standard" (1), "broadband" (2)`|Set `frequency/time domain` = `"time domain"` and `modulated gaussian wave` = `1` first|
|`pulse width`|number|-|Set `frequency/time domain` = `"time domain"` and `modulated gaussian wave` = `1` first|
|`type`|read-only|-|Read-only|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|None|
|`wavelength span`|number|-|Set `frequency/time domain` = `"wavelength(frequency domain)"` and `modulated gaussian wave` = `1` first|

### EME Port Group

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`as source port`|string|-|None|
|`as source port id`|number|-|None|
|`incident mode id`|number|-|None|
|`name`|string|-|Read-only for EME group ports|
|`type`|read-only|-|Read-only|

### ModePort, 3D solver (`addmodeport`, `addport`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|None|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`automatically remove pml modes`|number (0/1) or string|-|None|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|Set `bent waveguide` = `1` first|
|`bend location x`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location y`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location z`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend orientation`|number|-|Set `bent waveguide` = `1` first|
|`bend radius`|number|-|Set `bent waveguide` = `1` first|
|`bend waveguide width`|number|-|Set `bent waveguide` = `1` first|
|`bent waveguide`|number (0/1) or string|-|None|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`frequency points`|number|-|Set `multi-frequency field` = `1` first|
|`guess value`|number|-|Set `use max refractive index` = `0` first|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`material sampling type`|number (0/1) or string|-|None|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|None|
|`multi-frequency field`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`number of trial modes`|number|-|None|
|`phase shift`|number|-|None|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|Available only when using 3D solver (`is_3d` not `2D`/`2.5D`)|
|`pml cells x1` (`pml cells x min`)|number|-|None|
|`pml cells x2` (`pml cells x max`)|number|-|None|
|`pml cells y1` (`pml cells y min`)|number|-|None|
|`pml cells y2` (`pml cells y max`)|number|-|None|
|`pml cells z1` (`pml cells z min`)|number|-|None|
|`pml cells z2` (`pml cells z max`)|number|-|None|
|`pml kappa`|number|-|Set `advanced pml settings` = `1` first|
|`pml polynomial`|number|-|Set `advanced pml settings` = `1` first|
|`pml sigma`|number|-|Set `advanced pml settings` = `1` first|
|`rotation offset`|number|-|None|
|`selected mode indices`|array|-|Set `mode selection` = `"user select"` first|
|`selectmode`|number or array|-|None|
|`threshold for pml mode removal`|number|-|Set `automatically remove pml modes` = `1` first|
|`total mode`|number|-|None|
|`type`|read-only|-|Read-only|
|`use max refractive index`|number (0/1) or string|-|None|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|Set `incident axis` != `"x"` first|
|`x min`|number|-|Set `incident axis` != `"x"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `incident axis` != `"x"` first|
|`y max`|number|-|Set `incident axis` != `"y"` first|
|`y min`|number|-|Set `incident axis` != `"y"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `incident axis` != `"y"` first|
|`z max`|number|-|Set `incident axis` != `"z"` first|
|`z min`|number|-|Set `incident axis` != `"z"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `incident axis` != `"z"` first|

### ModePort, 2D or 2.5D solver (`addmodeport`, `addport`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|None|
|`amplitude`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`automatically remove pml modes`|number (0/1) or string|-|None|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|Set `bent waveguide` = `1` first|
|`bend location x`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location y`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location z`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend orientation`|number|-|Set `bent waveguide` = `1` first|
|`bend radius`|number|-|Set `bent waveguide` = `1` first|
|`bend waveguide width`|number|-|Set `bent waveguide` = `1` first|
|`bent waveguide`|number (0/1) or string|-|None|
|`cells x`|number|-|None|
|`cells y`|number|-|None|
|`cells z`|number|-|None|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`frequency points`|number|-|Set `multi-frequency field` = `1` first|
|`guess value`|number|-|Set `use max refractive index` = `0` first|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`material sampling type`|number (0/1) or string|-|None|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|Available only when 2D/2.5D solver polarization matches for `"fundamental te mode"` (requires TE) or `"fundamental tm mode"` (requires TM); otherwise unavailable|
|`multi-frequency field`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`number of trial modes`|number|-|None|
|`phase shift`|number|-|None|
|`pml cells x1` (`pml cells x min`)|number|-|None|
|`pml cells x2` (`pml cells x max`)|number|-|None|
|`pml cells y1` (`pml cells y min`)|number|-|None|
|`pml cells y2` (`pml cells y max`)|number|-|None|
|`pml cells z1` (`pml cells z min`)|number|-|None|
|`pml cells z2` (`pml cells z max`)|number|-|None|
|`pml kappa`|number|-|Set `advanced pml settings` = `1` first|
|`pml polynomial`|number|-|Set `advanced pml settings` = `1` first|
|`pml sigma`|number|-|Set `advanced pml settings` = `1` first|
|`rotation offset`|number|-|None|
|`selected mode indices`|array|-|Set `mode selection` = `"user select"` first|
|`selectmode`|number or array|-|None|
|`threshold for pml mode removal`|number|-|Set `automatically remove pml modes` = `1` first|
|`total mode`|number|-|None|
|`type`|read-only|-|Read-only|
|`use max refractive index`|number (0/1) or string|-|None|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|Set `incident axis` != `"x"` first|
|`x min`|number|-|Set `incident axis` != `"x"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Set `incident axis` != `"x"` first|
|`y max`|number|-|Set `incident axis` != `"y"` first|
|`y min`|number|-|Set `incident axis` != `"y"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Set `incident axis` != `"y"` first|
|`z max`|number|-|Set `incident axis` != `"z"` first|
|`z min`|number|-|Set `incident axis` != `"z"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Set `incident axis` != `"z"` first|

### EMEPort (`addemeport`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|None|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|None|
|`automatically remove pml modes`|number (0/1) or string|-|None|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|Set `bent waveguide` = `1` first|
|`bend location x`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location y`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location z`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend orientation`|number|-|Set `bent waveguide` = `1` first|
|`bend radius`|number|-|Set `bent waveguide` = `1` first|
|`bent waveguide`|number (0/1) or string|-|None|
|`boundary conditions x max` (`bct x max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions x min` (`bct x min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions y max` (`bct y max`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|None|
|`boundary conditions y min` (`bct y min`)|choice|`"pml" (1), "periodic" / "pbc" (2), "metal" / "pec" (3), "pmc" (4), "symmetric" (6), "anti-symmetric" (7)`|None|
|`cells x`|number|-|Read-only (for monitors other than port mode)|
|`cells y`|number|-|Read-only (for monitors other than port mode)|
|`cells z`|number|-|Read-only (for monitors other than port mode)|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|Read-only (fixed by EME solver propagation axis)|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|Available only when 2D/2.5D solver polarization matches for `"fundamental te mode"` (requires TE) or `"fundamental tm mode"` (requires TM); otherwise unavailable|
|`name`|string|-|None|
|`number of trial modes`|number|-|None|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|Available only when using 3D solver (`is_3d` not `2D`/`2.5D`)|
|`pml cells x1` (`pml cells x min`)|number|-|None|
|`pml cells x2` (`pml cells x max`)|number|-|None|
|`pml cells y1` (`pml cells y min`)|number|-|None|
|`pml cells y2` (`pml cells y max`)|number|-|None|
|`pml kappa`|number|-|Set `advanced pml settings` = `1` first|
|`pml polynomial`|number|-|Set `advanced pml settings` = `1` first|
|`pml sigma`|number|-|Set `advanced pml settings` = `1` first|
|`port location`|choice|`"left" (1), "right" (2)`|None|
|`rotation offset`|number|-|None|
|`selected mode indices`|array|-|Set `mode selection` = `"user select"` first|
|`threshold for pml mode removal`|number|-|Set `automatically remove pml modes` = `1` first|
|`total mode`|number|-|None|
|`type`|read-only|-|Read-only|
|`use max refractive index`|number (0/1) or string|-|None|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|Available only when EME propagation axis is not X and port `spatial_type` spans X|
|`x min`|number|-|Available only when EME propagation axis is not X and port `spatial_type` spans X|
|`x pos` (`x`)|number|-|Available only when EME propagation axis is not X|
|`x span`|number|-|Available only when EME propagation axis is not X and port `spatial_type` spans X|
|`y max`|number|-|Available only when EME propagation axis is not Y and port `spatial_type` spans Y|
|`y min`|number|-|Available only when EME propagation axis is not Y and port `spatial_type` spans Y|
|`y pos` (`y`)|number|-|Available only when EME propagation axis is not Y|
|`y span`|number|-|Available only when EME propagation axis is not Y and port `spatial_type` spans Y|
|`z max`|number|-|Available only when EME propagation axis is not Z and port `spatial_type` spans Z|
|`z min`|number|-|Available only when EME propagation axis is not Z and port `spatial_type` spans Z|
|`z pos` (`z`)|number|-|Available only when EME propagation axis is not Z|
|`z span`|number|-|Available only when EME propagation axis is not Z and port `spatial_type` spans Z|

### Import Generation (`addimportgeneration`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`name`|string|-|None|
|`type`|read-only|-|Read-only|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

## Monitors

### FDFPMonitor (`addpowermonitor`, `addfieldmonitor`, `adddftmonitor`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`apodization center`|number|-|Set `apodization type` != `"none"` first|
|`apodization function`|choice|`"gaussian" (1), "bartlett" (2), "blackman" (3), "connes" (4), "cosine" (5), "hanning" (6), "hamming" (7), "welch" (8), "uniform" (9)`|None|
|`apodization time width`|number|-|Set `apodization type` != `"none"` first|
|`apodization type`|choice|`"none" (1), "full" (2), "start" (3), "end" (4)`|None|
|`base on source setting`|number (0/1) or string|-|None|
|`central frequency`|number|-|Set `base on source setting` = `0` first|
|`central wavelength`|number|-|Set `base on source setting` = `0` first|
|`components`|choice|`"all", or combination of "ex", "ey", "ez", "hx", "hy", "hz", "px", "py", "pz"`|Set conflicting `px`/`py`/`pz` = `0` first (enabled Poynting components lock their required field components and `"all"`)|
|`desired sampling`|read-only|-|Read-only (cannot be set)|
|`enable mode expansion`|number (0/1) or string|-|None|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|Set `py` = `0` and `pz` = `0` first|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `pz` = `0` first|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `py` = `0` first|
|`frequency spacing`|number|-|Set `base on source setting` = `0` first|
|`frequency span`|number|-|Set `base on source setting` = `0` first|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|Set `py` = `0` and `pz` = `0` first|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `pz` = `0` first|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `py` = `0` first|
|`maximum frequency`|number|-|Set `base on source setting` = `0` first|
|`maximum wavelength`|number|-|Set `base on source setting` = `0` first|
|`min sampling per cycle`|number|-|None|
|`minimum frequency`|number|-|Set `base on source setting` = `0` first|
|`minimum wavelength`|number|-|Set `base on source setting` = `0` first|
|`name`|string|-|None|
|`nyquist limit`|read-only|-|Read-only (cannot be set)|
|`per # of dt`|read-only|-|Read-only (auto-determined by `min sampling per cycle`)|
|`per # of dx`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`per # of dy`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`per # of dz`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`px`|number (0/1) or string|-|None|
|`py`|number (0/1) or string|-|None|
|`pz`|number (0/1) or string|-|None|
|`record data in pml`|number (0/1) or string|-|None|
|`sampling frequency`|read-only|-|Read-only (cannot be set)|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|None|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|None|
|`wavelength spacing`|number|-|Set `base on source setting` = `0` first|
|`wavelength span`|number|-|Set `base on source setting` = `0` first|
|`x max`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x min`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`y max`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y min`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`z max`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z min`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|

### FDFPMonitor, mode expansion on, 3D solver (`addpowermonitor`, `addfieldmonitor`, `adddftmonitor`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|Set `enable mode expansion` = `1` first|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|Set `enable mode expansion` = `1` first|
|`apodization center`|number|-|Set `apodization type` != `"none"` first|
|`apodization function`|choice|`"gaussian" (1), "bartlett" (2), "blackman" (3), "connes" (4), "cosine" (5), "hanning" (6), "hamming" (7), "welch" (8), "uniform" (9)`|None|
|`apodization time width`|number|-|Set `apodization type` != `"none"` first|
|`apodization type`|choice|`"none" (1), "full" (2), "start" (3), "end" (4)`|None|
|`automatically remove pml modes`|number (0/1) or string|-|Set `enable mode expansion` = `1` first|
|`base on source setting`|number (0/1) or string|-|None|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|Set `enable mode expansion` = `1` and `bent waveguide` = `1` first|
|`bend location x`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location y`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location z`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend orientation`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` first|
|`bend radius`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` first|
|`bend waveguide width`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` first|
|`bent waveguide`|number (0/1) or string|-|Set `enable mode expansion` = `1` first|
|`central frequency`|number|-|Set `base on source setting` = `0` first|
|`central wavelength`|number|-|Set `base on source setting` = `0` first|
|`components`|choice|`"all", or combination of "ex", "ey", "ez", "hx", "hy", "hz", "px", "py", "pz"`|Set conflicting `px`/`py`/`pz` = `0` first (enabled Poynting components lock their required field components and `"all"`)|
|`desired sampling`|read-only|-|Read-only (cannot be set)|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`enable mode expansion`|number (0/1) or string|-|None|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|Set `py` = `0` and `pz` = `0` first|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `pz` = `0` first|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `py` = `0` first|
|`frequency points`|number|-|Set `enable mode expansion` = `1` and `multi-frequency field` = `1` first|
|`frequency spacing`|number|-|Set `base on source setting` = `0` first|
|`frequency span`|number|-|Set `base on source setting` = `0` first|
|`guess value`|number|-|Set `enable mode expansion` = `1` and `use max refractive index` = `0` first|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|Set `py` = `0` and `pz` = `0` first|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `pz` = `0` first|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `py` = `0` first|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`material sampling type`|number (0/1) or string|-|Set `enable mode expansion` = `1` first|
|`maximum frequency`|number|-|Set `base on source setting` = `0` first|
|`maximum wavelength`|number|-|Set `base on source setting` = `0` first|
|`min sampling per cycle`|number|-|None|
|`minimum frequency`|number|-|Set `base on source setting` = `0` first|
|`minimum wavelength`|number|-|Set `base on source setting` = `0` first|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|Set `enable mode expansion` = `1` first|
|`multi-frequency field`|number (0/1) or string|-|Set `enable mode expansion` = `1` first|
|`name`|string|-|None|
|`number of trial modes`|number|-|Set `enable mode expansion` = `1` first|
|`nyquist limit`|read-only|-|Read-only (cannot be set)|
|`per # of dt`|read-only|-|Read-only (auto-determined by `min sampling per cycle`)|
|`per # of dx`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`per # of dy`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`per # of dz`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`phi` (`angle phi`, `rotation angle phi`)|number|-|Set `enable mode expansion` = `1` first and available only in 3D solver|
|`pml cells x1` (`pml cells x min`)|number|-|Set `enable mode expansion` = `1` first|
|`pml cells x2` (`pml cells x max`)|number|-|Set `enable mode expansion` = `1` first|
|`pml cells y1` (`pml cells y min`)|number|-|Set `enable mode expansion` = `1` first|
|`pml cells y2` (`pml cells y max`)|number|-|Set `enable mode expansion` = `1` first|
|`pml cells z1` (`pml cells z min`)|number|-|Set `enable mode expansion` = `1` first|
|`pml cells z2` (`pml cells z max`)|number|-|Set `enable mode expansion` = `1` first|
|`pml kappa`|number|-|Set `enable mode expansion` = `1` and `advanced pml settings` = `1` first|
|`pml polynomial`|number|-|Set `enable mode expansion` = `1` and `advanced pml settings` = `1` first|
|`pml sigma`|number|-|Set `enable mode expansion` = `1` and `advanced pml settings` = `1` first|
|`px`|number (0/1) or string|-|None|
|`py`|number (0/1) or string|-|None|
|`pz`|number (0/1) or string|-|None|
|`record data in pml`|number (0/1) or string|-|None|
|`rotation offset`|number|-|Set `enable mode expansion` = `1` first|
|`sampling frequency`|read-only|-|Read-only (cannot be set)|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|None|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|None|
|`threshold for pml mode removal`|number|-|Set `enable mode expansion` = `1` and `automatically remove pml modes` = `1` first|
|`total mode`|number|-|Set `enable mode expansion` = `1` first|
|`type`|read-only|-|Read-only (cannot be set)|
|`use max refractive index`|number (0/1) or string|-|Set `enable mode expansion` = `1` first|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|None|
|`wavelength spacing`|number|-|Set `base on source setting` = `0` first|
|`wavelength span`|number|-|Set `base on source setting` = `0` first|
|`x max`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x min`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`y max`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y min`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`z max`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z min`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|

### FDFPMonitor, mode expansion on, 2D or 2.5D solver (`addpowermonitor`, `addfieldmonitor`, `adddftmonitor`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|Set `enable mode expansion` = `1` first|
|`angle` (`angle theta`, `rotation angle`, `rotation angle theta`)|number|-|Set `enable mode expansion` = `1` first|
|`apodization center`|number|-|Set `apodization type` != `"none"` first|
|`apodization function`|choice|`"gaussian" (1), "bartlett" (2), "blackman" (3), "connes" (4), "cosine" (5), "hanning" (6), "hamming" (7), "welch" (8), "uniform" (9)`|None|
|`apodization time width`|number|-|Set `apodization type` != `"none"` first|
|`apodization type`|choice|`"none" (1), "full" (2), "start" (3), "end" (4)`|None|
|`automatically remove pml modes`|number (0/1) or string|-|Set `enable mode expansion` = `1` first|
|`base on source setting`|number (0/1) or string|-|None|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|Set `enable mode expansion` = `1` and `bent waveguide` = `1` first|
|`bend location x`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location y`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location z`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend orientation`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` first|
|`bend radius`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` first|
|`bend waveguide width`|number|-|Set `enable mode expansion` = `1` and `bent waveguide` = `1` first|
|`bent waveguide`|number (0/1) or string|-|Set `enable mode expansion` = `1` first|
|`central frequency`|number|-|Set `base on source setting` = `0` first|
|`central wavelength`|number|-|Set `base on source setting` = `0` first|
|`components`|choice|`"all", or combination of "ex", "ey", "ez", "hx", "hy", "hz", "px", "py", "pz"`|Set conflicting `px`/`py`/`pz` = `0` first (enabled Poynting components lock their required field components and `"all"`)|
|`desired sampling`|read-only|-|Read-only (cannot be set)|
|`direction`|choice|`"forward" (1), "backward" (2)`|None|
|`enable mode expansion`|number (0/1) or string|-|None|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|Set `py` = `0` and `pz` = `0` first|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `pz` = `0` first|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `py` = `0` first|
|`frequency points`|number|-|Set `enable mode expansion` = `1` and `multi-frequency field` = `1` first|
|`frequency spacing`|number|-|Set `base on source setting` = `0` first|
|`frequency span`|number|-|Set `base on source setting` = `0` first|
|`guess value`|number|-|Set `enable mode expansion` = `1` and `use max refractive index` = `0` first|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|Set `py` = `0` and `pz` = `0` first|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `pz` = `0` first|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `py` = `0` first|
|`incident axis`|choice|`"x" (1), "y" (2), "z" (3)`|None|
|`material sampling type`|number (0/1) or string|-|Set `enable mode expansion` = `1` first|
|`maximum frequency`|number|-|Set `base on source setting` = `0` first|
|`maximum wavelength`|number|-|Set `base on source setting` = `0` first|
|`min sampling per cycle`|number|-|None|
|`minimum frequency`|number|-|Set `base on source setting` = `0` first|
|`minimum wavelength`|number|-|Set `base on source setting` = `0` first|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|Set `enable mode expansion` = `1` first (in 2D/2.5D, `"fundamental te mode"` requires TE polarization and `"fundamental tm mode"` requires TM polarization)|
|`multi-frequency field`|number (0/1) or string|-|Set `enable mode expansion` = `1` first|
|`name`|string|-|None|
|`number of trial modes`|number|-|Set `enable mode expansion` = `1` first|
|`nyquist limit`|read-only|-|Read-only (cannot be set)|
|`per # of dt`|read-only|-|Read-only (auto-determined by `min sampling per cycle`)|
|`per # of dx`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`per # of dy`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`per # of dz`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`pml cells x1` (`pml cells x min`)|number|-|Set `enable mode expansion` = `1` first|
|`pml cells x2` (`pml cells x max`)|number|-|Set `enable mode expansion` = `1` first|
|`pml cells y1` (`pml cells y min`)|number|-|Set `enable mode expansion` = `1` first|
|`pml cells y2` (`pml cells y max`)|number|-|Set `enable mode expansion` = `1` first|
|`pml cells z1` (`pml cells z min`)|number|-|Set `enable mode expansion` = `1` first|
|`pml cells z2` (`pml cells z max`)|number|-|Set `enable mode expansion` = `1` first|
|`pml kappa`|number|-|Set `enable mode expansion` = `1` and `advanced pml settings` = `1` first|
|`pml polynomial`|number|-|Set `enable mode expansion` = `1` and `advanced pml settings` = `1` first|
|`pml sigma`|number|-|Set `enable mode expansion` = `1` and `advanced pml settings` = `1` first|
|`px`|number (0/1) or string|-|None|
|`py`|number (0/1) or string|-|None|
|`pz`|number (0/1) or string|-|None|
|`record data in pml`|number (0/1) or string|-|None|
|`rotation offset`|number|-|Set `enable mode expansion` = `1` first|
|`sampling frequency`|read-only|-|Read-only (cannot be set)|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|None|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|None|
|`threshold for pml mode removal`|number|-|Set `enable mode expansion` = `1` and `automatically remove pml modes` = `1` first|
|`total mode`|number|-|Set `enable mode expansion` = `1` first|
|`type`|read-only|-|Read-only (cannot be set)|
|`use max refractive index`|number (0/1) or string|-|Set `enable mode expansion` = `1` first|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|None|
|`wavelength spacing`|number|-|Set `base on source setting` = `0` first|
|`wavelength span`|number|-|Set `base on source setting` = `0` first|
|`x max`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x min`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`y max`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y min`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`z max`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z min`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|

### TimeMonitor (`addtimemonitor`, `addtime`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`components`|choice|`"all", or combination of "ex", "ey", "ez", "hx", "hy", "hz", "px", "py", "pz"`|Set conflicting `px`/`py`/`pz` = `0` first (enabled Poynting components lock their required field components and `"all"`)|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|Set `py` = `0` and `pz` = `0` first|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `pz` = `0` first|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `py` = `0` first|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|Set `py` = `0` and `pz` = `0` first|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `pz` = `0` first|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|Set `px` = `0` and `py` = `0` first|
|`min sampling per cycle`|number|-|None|
|`name`|string|-|None|
|`per # of dt`|read-only|-|Read-only (auto-determined by `min sampling per cycle`)|
|`per # of dx`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`per # of dy`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`per # of dz`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`px`|number (0/1) or string|-|None|
|`py`|number (0/1) or string|-|None|
|`pz`|number (0/1) or string|-|None|
|`record data in pml`|number (0/1) or string|-|None|
|`sampling rate`|read-only|-|Read-only (cannot be set)|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|None|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|None|
|`start time`|number|-|None|
|`stop time`|number|-|Set `stop time type` = `"set stop time"` first|
|`stop time type`|choice|`"end of simulation" (1), "set stop time" (2)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x min`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`y max`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y min`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`z max`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z min`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|

### IndexMonitor (`addindexmonitor`, `addindex`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`base on source setting`|number (0/1) or string|-|None|
|`central frequency`|number|-|Set `base on source setting` = `0` first|
|`central wavelength`|number|-|Set `base on source setting` = `0` first|
|`frequency spacing`|number|-|Set `base on source setting` = `0` first|
|`frequency span`|number|-|Set `base on source setting` = `0` first|
|`maximum frequency`|number|-|Set `base on source setting` = `0` first|
|`maximum wavelength`|number|-|Set `base on source setting` = `0` first|
|`minimum frequency`|number|-|Set `base on source setting` = `0` first|
|`minimum wavelength`|number|-|Set `base on source setting` = `0` first|
|`name`|string|-|None|
|`per # of dx`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`per # of dy`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`per # of dz`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`record data in pml`|number (0/1) or string|-|None|
|`record surface conductivity`|number (0/1) or string|-|None|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|None|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|None|
|`wavelength spacing`|number|-|Set `base on source setting` = `0` first|
|`wavelength span`|number|-|Set `base on source setting` = `0` first|
|`x max`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x min`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`y max`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y min`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`z max`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z min`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|

### IndexMonitor (EME) (`addemeindex`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`name`|string|-|None|
|`per # of dx`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`per # of dy`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`record surface conductivity`|number (0/1) or string|-|None|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x min`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`y max`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y min`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`z max`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z min`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|

### EMEProfileMonitor (`addemeprofile`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`name`|string|-|None|
|`per # of dx`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`per # of dy`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`propagation direction resolution`|number|-|None|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x min`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`y max`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y min`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`z max`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z min`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|

### RCWAFieldMonitor (`addrcwafieldmonitor`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`ex` (`Ex` in RCWAFieldMonitor)|number (0/1) or string|-|None|
|`ey` (`Ey` in RCWAFieldMonitor)|number (0/1) or string|-|None|
|`ez` (`Ez` in RCWAFieldMonitor)|number (0/1) or string|-|None|
|`hx` (`Hx` in RCWAFieldMonitor)|number (0/1) or string|-|None|
|`hy` (`Hy` in RCWAFieldMonitor)|number (0/1) or string|-|None|
|`hz` (`Hz` in RCWAFieldMonitor)|number (0/1) or string|-|None|
|`name`|string|-|None|
|`spatial type`|choice|`"point" (1), "linear x" (2), "linear y" (3), "linear z" (4), "2d x" / "2d x normal" (5), "2d y" / "2d y normal" (6), "2d z" / "2d z normal" (7), "3d" (8)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x grid custom`|array|-|Available only when `spatial type` spans X (`"linear x"`, `"2d y normal"`, `"2d z normal"`, or `"3d"`) and set `x grid spacing` = `"custom"` first|
|`x grid spacing`|choice|`"uniform" (1), "custom" (2)`|Available only when `spatial type` spans X (`"linear x"`, `"2d y normal"`, `"2d z normal"`, or `"3d"`)|
|`x max`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x min`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x number points`|number|-|Available only when `spatial type` spans X (`"linear x"`, `"2d y normal"`, `"2d z normal"`, or `"3d"`) and set `x grid spacing` = `"uniform"` first|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`y grid custom`|array|-|Available only when `spatial type` spans Y (`"linear y"`, `"2d x normal"`, `"2d z normal"`, or `"3d"`) and set `y grid spacing` = `"custom"` first|
|`y grid spacing`|choice|`"uniform" (1), "custom" (2)`|Available only when `spatial type` spans Y (`"linear y"`, `"2d x normal"`, `"2d z normal"`, or `"3d"`)|
|`y max`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y min`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y number points`|number|-|Available only when `spatial type` spans Y (`"linear y"`, `"2d x normal"`, `"2d z normal"`, or `"3d"`) and set `y grid spacing` = `"uniform"` first|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`z grid custom`|array|-|Available only when `spatial type` spans Z (`"linear z"`, `"2d x normal"`, `"2d y normal"`, or `"3d"`) and set `z grid spacing` = `"custom"` first|
|`z grid spacing`|choice|`"uniform" (1), "custom" (2)`|Available only when `spatial type` spans Z (`"linear z"`, `"2d x normal"`, `"2d y normal"`, or `"3d"`)|
|`z max`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z min`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z number points`|number|-|Available only when `spatial type` spans Z (`"linear z"`, `"2d x normal"`, `"2d y normal"`, or `"3d"`) and set `z grid spacing` = `"uniform"` first|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|

### ModeMonitor (`addmodemonitor`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`advanced pml settings`|number|-|None|
|`automatically remove pml modes`|number (0/1) or string|-|None|
|`base on source setting`|number (0/1) or string|-|None|
|`bend location`|choice|`"simulation center" (0), "user specified" (1)`|Set `bent waveguide` = `1` first|
|`bend location x`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location y`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend location z`|number|-|Set `bent waveguide` = `1` and `bend location` = `"user specified"` first|
|`bend orientation`|number|-|Set `bent waveguide` = `1` first|
|`bend radius`|number|-|Set `bent waveguide` = `1` first|
|`bend waveguide width`|number|-|Set `bent waveguide` = `1` first|
|`bent waveguide`|number (0/1) or string|-|None|
|`central frequency`|number|-|Set `base on source setting` = `0` first|
|`central wavelength`|number|-|Set `base on source setting` = `0` first|
|`frequency points`|number|-|None|
|`frequency spacing`|number|-|Set `base on source setting` = `0` first|
|`frequency span`|number|-|Set `base on source setting` = `0` first|
|`guess value`|number|-|Set `use max refractive index` = `0` first|
|`material sampling type`|number (0/1) or string|-|None|
|`maximum frequency`|number|-|Set `base on source setting` = `0` first|
|`maximum wavelength`|number|-|Set `base on source setting` = `0` first|
|`minimum frequency`|number|-|Set `base on source setting` = `0` first|
|`minimum wavelength`|number|-|Set `base on source setting` = `0` first|
|`mode selection`|choice|`"fundamental mode" (1), "fundamental te mode" (2), "fundamental tm mode" (3), "user select" (4)`|None|
|`multi-frequency field`|number (0/1) or string|-|None|
|`name`|string|-|None|
|`number of trial modes`|number|-|None|
|`pml cells x1` (`pml cells x min`)|number|-|None|
|`pml cells x2` (`pml cells x max`)|number|-|None|
|`pml cells y1` (`pml cells y min`)|number|-|None|
|`pml cells y2` (`pml cells y max`)|number|-|None|
|`pml cells z1` (`pml cells z min`)|number|-|None|
|`pml cells z2` (`pml cells z max`)|number|-|None|
|`pml kappa`|number|-|Set `advanced pml settings` = `1` first|
|`pml polynomial`|number|-|Set `advanced pml settings` = `1` first|
|`pml sigma`|number|-|Set `advanced pml settings` = `1` first|
|`record data in pml`|number (0/1) or string|-|None|
|`record surface conductivity`|number (0/1) or string|-|None|
|`rotation offset`|number|-|None|
|`spatial interpolation`|choice|`"nearest mesh cell" (1), "none" (2)`|None|
|`threshold for pml mode removal`|number|-|Set `automatically remove pml modes` = `1` first|
|`total mode`|number|-|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use max refractive index`|number (0/1) or string|-|None|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`wavelength points` (`frequency points (MonitorMode)`)|number|-|None|
|`wavelength spacing`|number|-|Set `base on source setting` = `0` first|
|`wavelength span`|number|-|Set `base on source setting` = `0` first|
|`x max`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x min`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`y max`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y min`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`z max`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z min`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|

### ChargeMonitor (`addchargemonitor`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`name`|string|-|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x min`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|Available only when `spatial type` spans X (not `"point"`, `"linear y"`, `"linear z"`, or `"2d x normal"`)|
|`y max`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y min`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|Available only when `spatial type` spans Y (not `"point"`, `"linear x"`, `"linear z"`, or `"2d y normal"`)|
|`z max`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z min`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|Available only when `spatial type` spans Z (not `"point"`, `"linear x"`, `"linear y"`, or `"2d z normal"`)|

## Doping objects

### Constant Doping (`adddoping`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`concentration`|number|-|None|
|`dopant type`|choice|`"p" (0), "n" (1)`|None|
|`name`|string|-|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

### Diffusion Doping (`adddiffusion`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`concentration`|number|-|None|
|`distribution function`|choice|`"erfc" (0), "gaussian" (1)`|None|
|`dopant type`|choice|`"p" (0), "n" (1)`|None|
|`junction width`|number|-|None|
|`name`|string|-|None|
|`ref concentration`|number|-|None|
|`source face`|choice|`"x upper" (0), "y upper" (1), "z upper" (2), "x lower" (3), "y lower" (4), "z lower" (5)`|None|
|`type`|read-only|-|Read-only (cannot be set)|
|`use relative coordinate` (`use relative coordinates`)|number (0/1) or string|-|None|
|`x max`|number|-|None|
|`x min`|number|-|None|
|`x pos` (`x`)|number|-|None|
|`x span`|number|-|None|
|`y max`|number|-|None|
|`y min`|number|-|None|
|`y pos` (`y`)|number|-|None|
|`y span`|number|-|None|
|`z max`|number|-|None|
|`z min`|number|-|None|
|`z pos` (`z`)|number|-|None|
|`z span`|number|-|None|

## Interconnect elements

### Straight Waveguide (`addelement "Straight Waveguide"`, `addelement "Straight Waveguide Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`configuration`|string|-|None|
|`delay compensation`|number (0/1)|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`digital filter`|number (0/1)|-|None|
|`dispersion 1`|number|-|None|
|`dispersion 2`|number|-|None|
|`dispersion slope 1`|number|-|None|
|`dispersion slope 2`|number|-|None|
|`effective index 1`|number|-|None|
|`effective index 2`|number|-|None|
|`effective index temperature sensitivity 1`|number|-|None|
|`effective index temperature sensitivity 2`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`excess loss temperature sensitivity 1`|number|-|None|
|`excess loss temperature sensitivity 2`|number|-|None|
|`filter fit tolerance`|number|-|None|
|`fractional delay`|number (0/1)|-|None|
|`frequency`|number|-|None|
|`group index 1`|number|-|None|
|`group index 2`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`label 1`|string|-|None|
|`label 2`|string|-|None|
|`length`|number|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`loss 1`|number|-|None|
|`loss 2`|number|-|None|
|`maximum number of fir taps`|number|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`nominal temperature`|number|-|None|
|`number of fir taps`|number|-|None|
|`number of taps estimation`|string|-|None|
|`orthogonal identifier 1`|number|-|None|
|`orthogonal identifier 2`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`single tap filter`|number (0/1)|-|None|
|`temperature`|number|-|None|
|`thermal effects`|number (0/1)|-|None|
|`thermal fill factor`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Waveguide Arc Bend (`addelement "Waveguide Arc Bend"`, `addelement "Waveguide Arc Bend Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`angle`|number|-|None|
|`annotate`|number (0/1)|-|None|
|`configuration`|string|-|None|
|`delay compensation`|number (0/1)|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`digital filter`|number (0/1)|-|None|
|`dispersion 1`|number|-|None|
|`dispersion 2`|number|-|None|
|`dispersion slope 1`|number|-|None|
|`dispersion slope 2`|number|-|None|
|`effective index 1`|number|-|None|
|`effective index 2`|number|-|None|
|`effective index temperature sensitivity 1`|number|-|None|
|`effective index temperature sensitivity 2`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`excess loss temperature sensitivity 1`|number|-|None|
|`excess loss temperature sensitivity 2`|number|-|None|
|`filter fit tolerance`|number|-|None|
|`fractional delay`|number (0/1)|-|None|
|`frequency`|number|-|None|
|`group index 1`|number|-|None|
|`group index 2`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`label 1`|string|-|None|
|`label 2`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`loss 1`|number|-|None|
|`loss 2`|number|-|None|
|`maximum number of fir taps`|number|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`nominal temperature`|number|-|None|
|`number of fir taps`|number|-|None|
|`number of taps estimation`|string|-|None|
|`orthogonal identifier 1`|number|-|None|
|`orthogonal identifier 2`|number|-|None|
|`prefix`|string|-|None|
|`radius`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`single tap filter`|number (0/1)|-|None|
|`temperature`|number|-|None|
|`thermal effects`|number (0/1)|-|None|
|`thermal fill factor`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Waveguide Coupler (`addelement "Waveguide Coupler"`, `addelement "Waveguide Coupler Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`configuration`|string|-|None|
|`conjugate`|number (0/1)|-|None|
|`coupling coefficient 1`|number|-|None|
|`coupling coefficient 2`|number|-|None|
|`coupling coefficients 1`|matrix|-|None|
|`coupling coefficients 2`|matrix|-|None|
|`cross over length 1`|number|-|None|
|`cross over length 2`|number|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`filter delay`|number|-|None|
|`filter fit tolerance`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`input parameter`|string|-|None|
|`insertion loss`|number|-|None|
|`keywords`|string|-|None|
|`label 1`|string|-|None|
|`label 2`|string|-|None|
|`length`|number|-|None|
|`library`|string|-|None|
|`load from file`|number (0/1)|-|None|
|`local path`|string|-|None|
|`maximum number of fir taps`|number|-|None|
|`measurement filename 1`|string|-|None|
|`measurement filename 2`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`number of fir taps`|number|-|None|
|`number of taps estimation`|string|-|None|
|`orthogonal identifier 1`|number|-|None|
|`orthogonal identifier 2`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`single tap filter`|number (0/1)|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Waveguide Y Branch (`addelement "Waveguide Y Branch"`, `addelement "Waveguide Splitter"`, `addelement "Waveguide Combiner"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`configuration`|string|-|None|
|`coupling coefficient 1`|number|-|None|
|`coupling coefficient 2`|number|-|None|
|`cross over length 1`|number|-|None|
|`cross over length 2`|number|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`input parameter`|string|-|None|
|`insertion loss`|number|-|None|
|`keywords`|string|-|None|
|`label 1`|string|-|None|
|`label 2`|string|-|None|
|`length`|number|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`orthogonal identifier 1`|number|-|None|
|`orthogonal identifier 2`|number|-|None|
|`phase shift`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Waveguide Crossing (`addelement "Waveguide Crossing"`, `addelement "Waveguide Crossing Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`configuration`|string|-|None|
|`cross talk 1`|number|-|None|
|`cross talk 2`|number|-|None|
|`crosstalk phase 1`|number|-|None|
|`crosstalk phase 2`|number|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`label 1`|string|-|None|
|`label 2`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`orthogonal identifier 1`|number|-|None|
|`orthogonal identifier 2`|number|-|None|
|`prefix`|string|-|None|
|`reflection 1`|number|-|None|
|`reflection 2`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`transmission 1`|number|-|None|
|`transmission 2`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Double Bus Ring Resonator (`addelement "Double Bus Ring Resonator"`, `addelement "Double Bus Ring Resonator Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`configuration`|string|-|None|
|`coupling coefficient 1 1`|number|-|None|
|`coupling coefficient 1 2`|number|-|None|
|`coupling coefficient 2 1`|number|-|None|
|`coupling coefficient 2 2`|number|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`dispersion 1`|number|-|None|
|`dispersion 2`|number|-|None|
|`dispersion slope 1`|number|-|None|
|`dispersion slope 2`|number|-|None|
|`effective index 1`|number|-|None|
|`effective index 2`|number|-|None|
|`effective index temperature sensitivity 1`|number|-|None|
|`effective index temperature sensitivity 2`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`excess loss temperature sensitivity 1`|number|-|None|
|`excess loss temperature sensitivity 2`|number|-|None|
|`filter delay`|number|-|None|
|`filter fit tolerance`|number|-|None|
|`frequency`|number|-|None|
|`group index 1`|number|-|None|
|`group index 2`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`label 1`|string|-|None|
|`label 2`|string|-|None|
|`length`|number|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`loss 1`|number|-|None|
|`loss 2`|number|-|None|
|`maximum number of fir taps`|number|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`nominal temperature`|number|-|None|
|`number of fir taps`|number|-|None|
|`number of taps estimation`|string|-|None|
|`orthogonal identifier 1`|number|-|None|
|`orthogonal identifier 2`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`single tap filter`|number (0/1)|-|None|
|`temperature`|number|-|None|
|`thermal effects`|number (0/1)|-|None|
|`thermal fill factor`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Mach Zehnder Interferometer (`addelement "Mach Zehnder Interferometer"`, `addelement "Mach Zehnder Interferometer Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`configuration`|string|-|None|
|`coupling coefficient 1 1`|number|-|None|
|`coupling coefficient 1 2`|number|-|None|
|`coupling coefficient 2 1`|number|-|None|
|`coupling coefficient 2 2`|number|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`dispersion 1`|number|-|None|
|`dispersion 2`|number|-|None|
|`dispersion slope 1`|number|-|None|
|`dispersion slope 2`|number|-|None|
|`effective index 1`|number|-|None|
|`effective index 2`|number|-|None|
|`effective index temperature sensitivity 1`|number|-|None|
|`effective index temperature sensitivity 2`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`excess loss temperature sensitivity 1`|number|-|None|
|`excess loss temperature sensitivity 2`|number|-|None|
|`filter delay`|number|-|None|
|`filter fit tolerance`|number|-|None|
|`frequency`|number|-|None|
|`group index 1`|number|-|None|
|`group index 2`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`label 1`|string|-|None|
|`label 2`|string|-|None|
|`length 1`|number|-|None|
|`length 2`|number|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`loss 1`|number|-|None|
|`loss 2`|number|-|None|
|`maximum number of fir taps`|number|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`nominal temperature`|number|-|None|
|`number of fir taps`|number|-|None|
|`number of taps estimation`|string|-|None|
|`orthogonal identifier 1`|number|-|None|
|`orthogonal identifier 2`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`single tap filter`|number (0/1)|-|None|
|`temperature`|number|-|None|
|`thermal effects`|number (0/1)|-|None|
|`thermal fill factor`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Bragg Grating (`addelement "Bragg Grating"`, `addelement "Bragg Grating Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`apodization filename`|string|-|None|
|`apodization function`|number or string|-|None|
|`apodization parameter`|number|-|None|
|`apodization table`|matrix|-|None|
|`chirp coefficient`|number|-|None|
|`chirp filename`|string|-|None|
|`chirp function`|string|-|None|
|`chirp parameter`|number|-|None|
|`chirp table`|matrix|-|None|
|`configuration`|string|-|None|
|`coupling parameter`|string|-|None|
|`delay compensation`|number (0/1)|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`digital filter`|number (0/1)|-|None|
|`effective index 1`|number|-|None|
|`effective index 2`|number|-|None|
|`effective index change ac`|number|-|None|
|`effective index change dc`|number|-|None|
|`effective index temperature sensitivity 1`|number|-|None|
|`effective index temperature sensitivity 2`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`excess loss temperature sensitivity 1`|number|-|None|
|`excess loss temperature sensitivity 2`|number|-|None|
|`facet phase left 1`|number|-|None|
|`facet phase left 2`|number|-|None|
|`facet phase right 1`|number|-|None|
|`facet phase right 2`|number|-|None|
|`facet reflectivity left 1`|number|-|None|
|`facet reflectivity left 2`|number|-|None|
|`facet reflectivity right 1`|number|-|None|
|`facet reflectivity right 2`|number|-|None|
|`filter delay`|number|-|None|
|`filter fit tolerance`|number|-|None|
|`frequency`|number|-|None|
|`grating coupling coefficient`|number|-|None|
|`group index 1`|number|-|None|
|`group index 2`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`input parameter`|string|-|None|
|`keywords`|string|-|None|
|`label 1`|string|-|None|
|`label 2`|string|-|None|
|`length`|number|-|None|
|`library`|string|-|None|
|`load apodization from file`|number (0/1)|-|None|
|`load chirp from file`|number (0/1)|-|None|
|`local path`|string|-|None|
|`loss 1`|number|-|None|
|`loss 2`|number|-|None|
|`maximum number of fir taps`|number|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`nominal temperature`|number|-|None|
|`number of fir taps`|number|-|None|
|`number of steps`|number|-|None|
|`number of taps estimation`|string|-|None|
|`orthogonal identifier 1`|number|-|None|
|`orthogonal identifier 2`|number|-|None|
|`period`|number|-|None|
|`phase shift`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`single tap filter`|number (0/1)|-|None|
|`temperature`|number|-|None|
|`thermal effects`|number (0/1)|-|None|
|`thermal fill factor`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### CW Laser (`addelement "CW Laser"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`automatic seed`|number (0/1)|-|None|
|`azimuth`|number|-|None|
|`description`|string|-|None|
|`ellipticity`|number|-|None|
|`enable RIN`|number (0/1)|-|None|
|`enabled`|number (0/1)|-|None|
|`frequency`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`label 1`|string|-|None|
|`label 2`|string|-|None|
|`library`|string|-|None|
|`linewidth`|number|-|None|
|`linewidth distribution`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`number of output signals`|number|-|None|
|`orthogonal identifier 1`|number|-|None|
|`orthogonal identifier 2`|number|-|None|
|`output signal mode`|string|-|None|
|`phase`|number|-|None|
|`power`|number|-|None|
|`prefix`|string|-|None|
|`reference power`|number|-|None|
|`RIN`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`sample rate`|number|-|None|
|`seed`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Optical Amplitude Modulator (`addelement "Optical Amplitude Modulator"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`description`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`modes`|array|-|None|
|`modulation index`|number|-|None|
|`name`|string|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Optical Modulator Measured (`addelement "Optical Modulator Measured"`, `addelement "Optical Modulator Measured Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`absorption coefficient a`|number|-|None|
|`absorption coefficient b`|number|-|None|
|`absorption coefficient c`|number|-|None|
|`absorption coefficient d`|number|-|None|
|`annotate`|number (0/1)|-|None|
|`characteristic impedance`|number|-|None|
|`configuration`|string|-|None|
|`description`|string|-|None|
|`electrode type`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`frequency`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`impedance mismatch`|number (0/1)|-|None|
|`input parameter`|string|-|None|
|`keywords`|string|-|None|
|`length`|number|-|None|
|`library`|string|-|None|
|`load from file`|number (0/1)|-|None|
|`local path`|string|-|None|
|`measurement`|matrix|-|None|
|`measurement filename`|string|-|None|
|`measurement type`|string|-|None|
|`microwave index`|number|-|None|
|`microwave loss`|number|-|None|
|`model`|string|-|None|
|`modes`|array|-|None|
|`name`|string|-|None|
|`number of steps`|number|-|None|
|`optical index`|number|-|None|
|`phase coefficient a`|number|-|None|
|`phase coefficient b`|number|-|None|
|`phase coefficient c`|number|-|None|
|`phase coefficient d`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`source impedance`|number|-|None|
|`terminating impedance`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Optical Attenuator (`addelement "Optical Attenuator"`, `addelement "Optical Attenuator Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`attenuation`|number|-|None|
|`configuration`|string|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`enable return loss`|number (0/1)|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`modes`|array|-|None|
|`name`|string|-|None|
|`prefix`|string|-|None|
|`return loss`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Optical Switch (`addelement "Optical Switch"`, `addelement "Optical Switch Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`configuration`|string|-|None|
|`control`|string|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`insertion loss`|number|-|None|
|`isolation`|number|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`modes`|array|-|None|
|`name`|string|-|None|
|`prefix`|string|-|None|
|`return loss`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Optical Y Switch (`addelement "Optical Y Switch"`, `addelement "Optical Y Switch Unidirectional"`, `addelement "Optical Y Select Unidirectional"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`configuration`|string|-|None|
|`control`|string|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`insertion loss`|number|-|None|
|`isolation`|number|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`modes`|array|-|None|
|`name`|string|-|None|
|`prefix`|string|-|None|
|`return loss`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### PIN Photodetector (`addelement "PIN Photodetector"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`automatic seed`|number (0/1)|-|None|
|`convert noise bins`|number (0/1)|-|None|
|`dark current`|number|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`enable power saturation`|number (0/1)|-|None|
|`enable shot noise`|number (0/1)|-|None|
|`enable thermal noise`|number (0/1)|-|None|
|`enabled`|number (0/1)|-|None|
|`filter delay`|number|-|None|
|`filter fit tolerance`|number|-|None|
|`frequency`|number|-|None|
|`frequency at max power`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`input parameter`|string|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`load from file`|number (0/1)|-|None|
|`local path`|string|-|None|
|`maximum number of fir taps`|number|-|None|
|`measurement`|matrix|-|None|
|`measurement filename`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`number of fir taps`|number|-|None|
|`number of taps estimation`|string|-|None|
|`prefix`|string|-|None|
|`responsivity`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`saturation power`|number|-|None|
|`seed`|number|-|None|
|`single tap filter`|number (0/1)|-|None|
|`thermal noise`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Optical Network Analyzer (`addelement "Optical Network Analyzer"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`analysis type`|number or string|-|None|
|`angle unit`|string|-|None|
|`annotate`|number (0/1)|-|None|
|`append`|number (0/1)|-|None|
|`calculate dispersion slope`|number (0/1)|-|None|
|`center frequency`|number|-|None|
|`data export`|number (0/1)|-|None|
|`delay`|number|-|None|
|`description`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`excitation`|string|-|None|
|`filename`|string|-|None|
|`frequency range`|number|-|None|
|`fwhm excursion`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`include delays`|number (0/1)|-|None|
|`input parameter`|string|-|None|
|`input signal index`|number|-|None|
|`input signal selection`|string|-|None|
|`keywords`|string|-|None|
|`label`|string|-|None|
|`library`|string|-|None|
|`limit time range`|number (0/1)|-|None|
|`local path`|string|-|None|
|`maximum number of iterations`|number|-|None|
|`minimum amplitude`|number|-|None|
|`minimum angle`|number|-|None|
|`minimum loss`|number|-|None|
|`model`|string|-|None|
|`multithreading`|number (0/1)|-|None|
|`name`|string|-|None|
|`number of input ports`|number|-|None|
|`number of output signals`|number|-|None|
|`number of peaks`|number|-|None|
|`number of points`|number|-|None|
|`number of threads`|number|-|None|
|`orthogonal identifier`|number|-|None|
|`output signal mode`|string|-|None|
|`peak analysis`|number (0/1)|-|None|
|`peak at maximum`|number (0/1)|-|None|
|`peak excursion`|number|-|None|
|`peak threshold`|number|-|None|
|`pit excursion`|number|-|None|
|`plot kind`|string|-|None|
|`power`|number|-|None|
|`prefix`|string|-|None|
|`relative to center`|number (0/1)|-|None|
|`rotated`|number (0/1)|-|None|
|`sensitivity`|number|-|None|
|`single mode`|number (0/1)|-|None|
|`start frequency`|number|-|None|
|`start time`|number|-|None|
|`stop frequency`|number|-|None|
|`stop on convergence`|number (0/1)|-|None|
|`stop time`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Optical Spectrum Analyzer (`addelement "Optical Spectrum Analyzer"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`bandwidth`|number|-|None|
|`description`|string|-|None|
|`display memory length`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`icon type`|string|-|None|
|`include delays`|number (0/1)|-|None|
|`input signal index`|number|-|None|
|`input signal selection`|string|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`limit display memory`|number (0/1)|-|None|
|`limit frequency range`|number (0/1)|-|None|
|`limit time range`|number (0/1)|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`plot format`|string|-|None|
|`plot kind`|string|-|None|
|`power unit`|string|-|None|
|`prefix`|string|-|None|
|`reference level`|number|-|None|
|`refresh`|number (0/1)|-|None|
|`refresh length`|number|-|None|
|`resolution`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`sensitivity`|number|-|None|
|`spectrogram`|number (0/1)|-|None|
|`spectrogram time overlap`|number|-|None|
|`spectrogram time window`|number|-|None|
|`spectrogram window function`|string|-|None|
|`start frequency`|number|-|None|
|`start time`|number|-|None|
|`stop frequency`|number|-|None|
|`stop time`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Optical Oscilloscope (`addelement "Optical Oscilloscope"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`automatic seed`|number (0/1)|-|None|
|`convert noise bins`|number (0/1)|-|None|
|`description`|string|-|None|
|`display memory length`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`frequency`|number|-|None|
|`frequency at max power`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`icon type`|string|-|None|
|`include delays`|number (0/1)|-|None|
|`input signal index`|number|-|None|
|`input signal selection`|string|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`limit display memory`|number (0/1)|-|None|
|`limit time range`|number (0/1)|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`plot format`|string|-|None|
|`power unit`|string|-|None|
|`prefix`|string|-|None|
|`refresh`|number (0/1)|-|None|
|`refresh length`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`seed`|number|-|None|
|`sensitivity`|number|-|None|
|`start time`|number|-|None|
|`stop time`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Oscilloscope (`addelement "Oscilloscope"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`description`|string|-|None|
|`display memory length`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`icon type`|string|-|None|
|`include delays`|number (0/1)|-|None|
|`input signal index`|number|-|None|
|`input signal selection`|string|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`limit display memory`|number (0/1)|-|None|
|`limit time range`|number (0/1)|-|None|
|`local path`|string|-|None|
|`minimum amplitude`|number|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`prefix`|string|-|None|
|`refresh`|number (0/1)|-|None|
|`refresh length`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`start time`|number|-|None|
|`stop time`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Spectrum Analyzer (`addelement "Spectrum Analyzer"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`bandwidth`|number|-|None|
|`description`|string|-|None|
|`display memory length`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`frequency range`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`icon type`|string|-|None|
|`include delays`|number (0/1)|-|None|
|`input signal index`|number|-|None|
|`input signal selection`|string|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`limit display memory`|number (0/1)|-|None|
|`limit frequency range`|number (0/1)|-|None|
|`limit time range`|number (0/1)|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`plot format`|string|-|None|
|`power unit`|string|-|None|
|`prefix`|string|-|None|
|`reference level`|number|-|None|
|`refresh`|number (0/1)|-|None|
|`refresh length`|number|-|None|
|`remove dc`|number (0/1)|-|None|
|`resolution`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`sensitivity`|number|-|None|
|`spectrogram`|number (0/1)|-|None|
|`spectrogram time overlap`|number|-|None|
|`spectrogram time window`|number|-|None|
|`spectrogram window function`|string|-|None|
|`start time`|number|-|None|
|`stop time`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Logic Analyzer (`addelement "Logic Analyzer"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`description`|string|-|None|
|`display memory length`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`icon type`|string|-|None|
|`include delays`|number (0/1)|-|None|
|`input signal index`|number|-|None|
|`input signal selection`|string|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`limit display memory`|number (0/1)|-|None|
|`limit time range`|number (0/1)|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`prefix`|string|-|None|
|`refresh`|number (0/1)|-|None|
|`refresh length`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`start time`|number|-|None|
|`stop time`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Eye Diagram (`addelement "Eye Diagram"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`BER estimation`|string|-|None|
|`binning size`|number|-|None|
|`bit pattern input`|string|-|None|
|`bitrate`|number|-|None|
|`calculate graphs`|number (0/1)|-|None|
|`calculate measurements`|number (0/1)|-|None|
|`clock recovery`|string|-|None|
|`color grading`|number (0/1)|-|None|
|`decision instant`|number|-|None|
|`decision point`|number|-|None|
|`description`|string|-|None|
|`display memory length`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`eye opening tolerance`|number|-|None|
|`eye period`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`icon type`|string|-|None|
|`ignore end periods`|number|-|None|
|`ignore start periods`|number|-|None|
|`include delays`|number (0/1)|-|None|
|`input signal index`|number|-|None|
|`input signal selection`|string|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`limit display memory`|number (0/1)|-|None|
|`limit time range`|number (0/1)|-|None|
|`local path`|string|-|None|
|`minimum amplitude`|number|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`number of levels`|number|-|None|
|`plot waveforms`|number (0/1)|-|None|
|`prefix`|string|-|None|
|`random sampling`|number (0/1)|-|None|
|`refresh`|number (0/1)|-|None|
|`refresh length`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`signal reference input`|string|-|None|
|`smoothness`|number|-|None|
|`start time`|number|-|None|
|`stop time`|number|-|None|
|`synchronization delay`|number|-|None|
|`threshold`|number|-|None|
|`time unit`|string|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Data Recovery (`addelement "Data Recovery"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`bitrate`|number|-|None|
|`decision instant`|number|-|None|
|`decision method`|string|-|None|
|`decision point`|number|-|None|
|`description`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`load threshold from file`|number (0/1)|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`noise variance`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`synchronization delay`|number|-|None|
|`threshold filename`|string|-|None|
|`threshold table`|matrix|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### PRBS Generator (`addelement "PRBS Generator"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`automatic seed`|number (0/1)|-|None|
|`bitrate`|number|-|None|
|`codeword`|string|-|None|
|`description`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`measurement filename`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`number of output signals`|number|-|None|
|`order`|number|-|None|
|`output`|string|-|None|
|`output signal mode`|string|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`seed`|number|-|None|
|`time window`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### NRZ Pulse Generator (`addelement "NRZ Pulse Generator"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`annotate`|number (0/1)|-|None|
|`bias`|number|-|None|
|`description`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`fall period`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`output signal mode`|string|-|None|
|`overshoot factor`|number|-|None|
|`overshoot period`|number|-|None|
|`pre emphasis`|number (0/1)|-|None|
|`prefix`|string|-|None|
|`rise period`|number|-|None|
|`rotated`|number (0/1)|-|None|
|`sample rate`|number|-|None|
|`type`|read-only|-|None|
|`undershoot factor`|number|-|None|
|`undershoot period`|number|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### LP Bessel Filter (`addelement "LP Bessel Filter"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`cutoff frequency`|number|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`insertion loss`|number|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`order`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Traveling Wave Electrode (`addelement "Traveling Wave Electrode"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`characteristic impedance filename`|string|-|None|
|`characteristic impedance table`|matrix|-|None|
|`characteristic impedance type`|string|-|None|
|`characteristic reactance`|number|-|None|
|`characteristic resistance`|number|-|None|
|`constant junction capacitance`|number|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`enabled`|number (0/1)|-|None|
|`filter delay`|number|-|None|
|`filter fit tolerance`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`junction capacitance filename`|string|-|None|
|`junction capacitance table`|matrix|-|None|
|`junction capacitance type`|string|-|None|
|`junction resistance`|number|-|None|
|`keywords`|string|-|None|
|`length`|number|-|None|
|`library`|string|-|None|
|`load characteristic impedance from file`|number (0/1)|-|None|
|`load junction capacitance from file`|number (0/1)|-|None|
|`load loss from file`|number (0/1)|-|None|
|`load microwave index from file`|number (0/1)|-|None|
|`load source impedance from file`|number (0/1)|-|None|
|`load terminating impedance from file`|number (0/1)|-|None|
|`local path`|string|-|None|
|`loss filename`|string|-|None|
|`loss reference frequency`|number|-|None|
|`loss table`|matrix|-|None|
|`loss type`|string|-|None|
|`maximum number of fir taps`|number|-|None|
|`microwave index`|number|-|None|
|`microwave index filename`|string|-|None|
|`microwave index table`|matrix|-|None|
|`microwave index type`|string|-|None|
|`microwave loss`|number|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`number of fir taps`|number|-|None|
|`number of taps estimation`|string|-|None|
|`optical index`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`single tap filter`|number (0/1)|-|None|
|`source impedance filename`|string|-|None|
|`source impedance table`|matrix|-|None|
|`source impedance type`|string|-|None|
|`source reactance`|number|-|None|
|`source resistance`|number|-|None|
|`stop frequency`|number|-|None|
|`terminating impedance filename`|string|-|None|
|`terminating impedance table`|matrix|-|None|
|`terminating impedance type`|string|-|None|
|`terminating reactance`|number|-|None|
|`terminating resistance`|number|-|None|
|`time variant digital filter`|number (0/1)|-|None|
|`transfer function`|matrix|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Digital Logic (`addelement "Digital Logic"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`description`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`logic operator`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`number of input ports`|number|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Digital NOT (`addelement "Digital NOT"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`description`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### DC Source (`addelement "DC Source"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`amplitude`|number|-|None|
|`annotate`|number (0/1)|-|None|
|`description`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`number of output signals`|number|-|None|
|`output signal mode`|string|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`sample rate`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Compound Element (`addelement "Compound Element"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`analysis script`|string|-|None|
|`annotate`|number (0/1)|-|None|
|`bitrate`|number|-|None|
|`check internal monitors`|number (0/1)|-|None|
|`component id`|string|-|None|
|`deadlock resolution`|string|-|None|
|`delay insertion`|number (0/1)|-|None|
|`description`|string|-|None|
|`diagnostic data export`|number (0/1)|-|None|
|`diagnostic data filename`|string|-|None|
|`diagnostic size`|number|-|None|
|`diagnostic start frequency`|number|-|None|
|`diagnostic stop frequency`|number|-|None|
|`digital filter type`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`expandable`|number (0/1)|-|None|
|`filter delay`|number|-|None|
|`filter fit number of iterations`|number|-|None|
|`filter fit rolloff`|number|-|None|
|`filter fit tolerance`|number|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`import file`|string|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`internal electrical equivalent`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`layout name`|string|-|None|
|`library`|string|-|None|
|`local path`|string|-|None|
|`maximum number of fir taps`|number|-|None|
|`maximum number of iir taps`|number|-|None|
|`mcs`|number (0/1)|-|None|
|`mcs filename`|string|-|None|
|`model`|string|-|None|
|`modes`|array|-|None|
|`name`|string|-|None|
|`number of fir taps`|number|-|None|
|`number of iir taps`|number|-|None|
|`number of output signals`|number|-|None|
|`number of taps estimation`|string|-|None|
|`output signal mode`|string|-|None|
|`prefix`|string|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`run setup script`|number (0/1)|-|None|
|`sample rate`|number|-|None|
|`scattering data analysis`|number (0/1)|-|None|
|`setup script`|string|-|None|
|`spt file`|string|-|None|
|`temperature`|number|-|None|
|`time window`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`version`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|

### Optical N Port S-Parameter (`addelement "Optical N Port S-Parameter"`)

|Property|Value Type|Options|Prerequisites|
|:---|:---|:---|:---|
|`annotate`|number (0/1)|-|None|
|`configuration`|string|-|None|
|`delay compensation`|number (0/1)|-|None|
|`description`|string|-|None|
|`diagnostic size`|number|-|None|
|`digital filter type`|string|-|None|
|`enabled`|number (0/1)|-|None|
|`filter fit number of iterations`|number|-|None|
|`filter fit rolloff`|number|-|None|
|`filter fit tolerance`|number|-|None|
|`fractional delay`|number (0/1)|-|None|
|`horizontal flipped`|number (0/1)|-|None|
|`initialize filter taps`|number (0/1)|-|None|
|`keywords`|string|-|None|
|`library`|string|-|None|
|`load from file`|number (0/1)|-|None|
|`local path`|string|-|None|
|`maximum number of fir taps`|number|-|None|
|`maximum number of iir taps`|number|-|None|
|`model`|string|-|None|
|`name`|string|-|None|
|`number of fir taps`|number|-|None|
|`number of iir taps`|number|-|None|
|`number of taps estimation`|string|-|None|
|`order`|number|-|None|
|`passivity`|number (0/1)|-|None|
|`passivity tolerance`|number|-|None|
|`prefix`|string|-|None|
|`reciprocity`|number (0/1)|-|None|
|`remove disconnected ports`|number (0/1)|-|None|
|`rotated`|number (0/1)|-|None|
|`run diagnostic`|number (0/1)|-|None|
|`s parameters filename`|string|-|None|
|`temperature`|number|-|None|
|`type`|read-only|-|None|
|`url`|string|-|None|
|`vertical flipped`|number (0/1)|-|None|
|`window function`|string|-|None|
|`x coordinate`|number|-|None|
|`x position`|number|-|None|
|`y coordinate`|number|-|None|
|`y position`|number|-|None|
