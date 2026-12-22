---
title: addelement
description: 介绍对象设置中 `addelement` 命令的用途、语法和示例。
keywords: addelement,Setting Objects,对象设置
businessId: Script-Commands_addelement
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addelement

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
从元件库中向当前组作用域添加一个指定类型的元件。该函数不返回任何数据。

**语法**
|代码|功能|
|:---|:---|
|`addelement("element_type");`|从元件库中向当前组作用域添加一个类型为 *element_type* 的元件。|

**示例**
以下脚本命令将向仿真环境中添加一个波导耦合器并编辑其属性。

```msf
addelement("Waveguide Coupler");
element_name = "coupler_1";
set("name", element_name);
set("x position", 0);
set("y position", 0);
set("coupling coefficient 1", 0.3);
```

**另见**
[`createcompound`](createcompound-zh.md)
