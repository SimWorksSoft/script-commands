---
title: autoarrange
description: Arranges the port positions and dimensions of the specified compound element automatically, equivalent to the Arrange button on the Ports page of the element...
keywords: autoarrange,Setting Objects,对象设置
businessId: Script-Commands_autoarrange
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# autoarrange

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Arranges the port positions and dimensions of the specified compound element automatically, equivalent to the Arrange button on the Ports page of the element editor.

**Syntax**
|Code|Function|
|:---|:---|
|`autoarrange("element");`|Arranges the port positions and dimensions of the compound element named *element*. This command does not return anything.|

**Example**
Arrange the ports of the compound element named *COMPOUND_1*.

```msf
autoarrange("COMPOUND_1");
```

**See also**
[`createcompound`](createcompound.md)
