---
title: addport (Interconnect)
description: 介绍对象设置中 `addport (Interconnect)` 命令的用途、语法和示例。
keywords: addport (Interconnect),Setting Objects,对象设置
businessId: Script-Commands_addport-interconnect
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addport (Interconnect)

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
向指定的复合元件（compound element）添加一个端口。此命令不适用于基本元件（primitive element）。

**语法**
|代码|功能|
|:---|:---|
|`addport("element", "port", "type", "data", "position", location);`|向指定的复合元件添加具有指定属性的端口，并返回所创建端口的名称。|

上表中各参数的含义说明如下：

| 名称 | 类型 | 默认值 | 说明 |
|:---|:---|:---|:---|
| element | string | - | 要添加端口的复合元件名称。 |
| port | string | - | 要添加的端口名称。如果已存在同名端口，则对其进行修改。 |
| type | string | - | 端口类型。可选值为 *Bidirectional*、*Input*、*Output* 和 *Analyzer Input*。 |
| data | string | - | 端口的数据类型。可选值为 *Variant*、*Optical Signal*、*Electrical Signal* 和 *Digital Signal*。 |
| position | string | Left（可选） | 端口在元件上的位置。可选值为 *Top*、*Bottom*、*Left* 和 *Right*。 |
| location | number | 0（可选） | 端口的位置比例，取值范围为 [0, 1]。超出范围的值将被截断。 |

**示例**

```msf
# Add an input port for optical signals to the compound element named COMPOUND_1.
addport("COMPOUND_1", "port 1", "input", "optical signal");

# Add an output port for electrical signals to the compound element named COMPOUND_1, with the specified position and location.
addport("COMPOUND_1", "port 2", "output", "electrical signal", "right", 0.5);
```

**另见**
[`autoarrange`](autoarrange-zh.md), [`getports`](../getting-data/getports-zh.md)
