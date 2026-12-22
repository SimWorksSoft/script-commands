---
title: createcompound
description: 介绍对象设置中 `createcompound` 命令的用途、语法和示例。
keywords: createcompound,Setting Objects,对象设置
businessId: Script-Commands_createcompound
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# createcompound

[`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
使用当前选中的元件创建一个复合元件。

**语法**
|代码|功能|
|:---|:---|
|`createcompound;`|使用当前选中的元件创建一个复合元件。|

**示例**
选中所有元件并使用它们创建一个复合元件。

```msf
selectall;
createcompound;
```

**另见**
[`addtogroup`](addtogroup-zh.md)
