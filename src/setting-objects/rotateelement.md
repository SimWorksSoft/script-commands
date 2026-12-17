---
title: rotateelement
description: Rotates the specified element by 90 degrees clockwise, equivalent to the Rotate button in the schematic editor.
keywords: rotateelement,Setting Objects,对象设置
businessId: Script-Commands_rotateelement
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# rotateelement

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Rotates the specified element by 90 degrees clockwise, equivalent to the Rotate button in the schematic editor.

**Syntax**
|Code|Function|
|:---|:---|
|`rotateelement("element");`|Rotates the element named *element* by 90 degrees clockwise.|

**Example**
Rotate the element named *straight waveguide_1*.

```msf
rotateelement("straight waveguide_1");
```

**See also**
[`flipelement`](flipelement.md)
