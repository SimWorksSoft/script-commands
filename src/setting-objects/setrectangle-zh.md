---
title: setrectangle
description: 介绍对象设置中 `setrectangle` 命令的用途、语法和示例。
keywords: setrectangle,Setting Objects,对象设置
businessId: Script-Commands_setrectangle
language: zh-CN
sort:
published: true
date: 2026-12-18T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2026-12-18T00:00:00.000Z
---

# setrectangle

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the width or height of an element rectangle.

**Syntax**
|Code|Function|
|:---|:---|
|`setrectangle("element",w,h);`|Sets the width (w) and height (h) of an element rectangle.|

**Example**
To set the element named "ONA_1" with w=200 and h=200, use the following script:

```msf
setrectangle("ONA_1", 200,200);
```

**See also**
[`getrectangle`](../getting-data/getrectangle-zh.md), [`setposition`](setposition-zh.md)
