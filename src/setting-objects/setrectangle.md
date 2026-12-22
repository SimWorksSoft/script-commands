---
title: setrectangle
description: Sets the width or height of an element rectangle.
keywords: setrectangle,Setting Objects,对象设置
businessId: Script-Commands_setrectangle
language: en-US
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
[`getrectangle`](../getting-data/getrectangle.md), [`setposition`](setposition.md)
