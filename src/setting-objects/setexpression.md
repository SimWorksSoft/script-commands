---
title: setexpression
description: Sets the specified property of the specified element to an expression.
keywords: setexpression,Setting Objects,对象设置
businessId: Script-Commands_setexpression
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# setexpression

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Sets the specified property of the specified element to an expression.

**Syntax**
|Code|Function|
|:---|:---|
|`setexpression("element", "property_name", "expression");`|Sets the property *property_name* of the element named *element* to the expression *expression*.|

**Example**
Set the insertion loss of the element named *coupler_1* to the expression `sqrt(2)/2`.

```msf
setexpression("coupler_1", "insertion loss", "sqrt(2)/2");
```

**See also**
[`set`](set.md), [`setposition`](setposition.md)
