---
title: getrectangle
description: Gets the width or height of an element rectangle.
keywords: getrectangle,Getting Data,数据获取
businessId: Script-Commands_getrectangle
language: en-US
sort:
published: true
date: 2026-12-18T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2026-12-18T00:00:00.000Z
---

# getrectangle

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Gets the width or height of an element rectangle.

**Syntax**
|Code|Function|
|:---|:---|
|`getrectangle("element","w");`|Returns the width of an element rectangle.|
|`getrectangle("element","h");`|Returns the height of an element rectangle.|

**Example**
To get the width of the element named "ONA_1", use the following script:

```msf
getrectangle("ONA_1", "w")
```

Result:

```msf
val =
           55
```

**See also**
[`setrectangle`](../setting-objects/setrectangle.md), [`setposition`](../setting-objects/setposition.md)
