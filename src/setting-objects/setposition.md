---
title: setposition
description: Sets the horizontal and vertical positions of the specified element.
keywords: setposition,Setting Objects,对象设置
businessId: Script-Commands_setposition
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setposition

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the horizontal and vertical positions of the specified element.

**Syntax**
|Code|Function|
|:---|:---|
|`setposition("element", x_pos, y_pos);`|Sets the position of the element named *element* to *x_pos* and *y_pos*(unit: m).|

**Example**
Set the position of an element named "coupler_1" to *x* = 2 μm and *y* = 4 μm.

```msf
setposition("coupler_1", 2e-6, 4e-6);  # unit: m
```

**See also**
[`set`](set.md), [`setexpression`](setexpression.md)
