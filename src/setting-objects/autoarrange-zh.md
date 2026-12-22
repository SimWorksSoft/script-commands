---
title: autoarrange
description: 介绍对象设置中 `autoarrange` 命令的用途、语法和示例。
keywords: autoarrange,Setting Objects,对象设置
businessId: Script-Commands_autoarrange
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# autoarrange

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
自动排列指定复合元件的端口位置和尺寸，等效于元件编辑器中 Ports 页面上的 Arrange 按钮。

**语法**
|代码|功能|
|:---|:---|
|`autoarrange("element");`|自动排列名为 *element* 的复合元件的端口位置和尺寸。此命令不返回任何值。|

**示例**
自动排列名为 *COMPOUND_1* 的复合元件的端口。

```msf
autoarrange("COMPOUND_1");
```

**另见**
[`createcompound`](createcompound-zh.md)
