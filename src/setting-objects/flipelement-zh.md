---
title: flipelement
description: 介绍对象设置中 `flipelement` 命令的用途、语法和示例。
keywords: flipelement,Setting Objects,对象设置
businessId: Script-Commands_flipelement
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# flipelement

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
水平翻转指定元件，等效于原理图编辑器中的水平翻转（Horizontal Flip）按钮。

**语法**
|代码|功能|
|:---|:---|
|`flipelement("element");`|水平翻转名为 *element* 的元件。|

**示例**
翻转名为 *straight waveguide_1* 的元件。

```msf
flipelement("straight waveguide_1");
```

**另见**
[`rotateelement`](rotateelement-zh.md)
