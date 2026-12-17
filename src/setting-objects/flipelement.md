---
title: flipelement
description: Flips the specified element horizontally, equivalent to the Horizontal Flip button in the schematic editor.
keywords: flipelement,Setting Objects,对象设置
businessId: Script-Commands_flipelement
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# flipelement

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Flips the specified element horizontally, equivalent to the Horizontal Flip button in the schematic editor.

**Syntax**
|Code|Function|
|:---|:---|
|`flipelement("element");`|Flips the element named *element* horizontally.|

**Example**
Flip the element named *straight waveguide_1*.

```msf
flipelement("straight waveguide_1");
```

**See also**
[`rotateelement`](rotateelement.md)
