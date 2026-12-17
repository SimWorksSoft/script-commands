---
title: disconnect
description: Removes the connection between two ports of the specified elements, or removes all the connections of the specified element.
keywords: disconnect,Setting Objects,对象设置
businessId: Script-Commands_disconnect
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# disconnect

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Removes the connection between two ports of the specified elements, or removes all the connections of the specified element.

**Syntax**
|Code|Function|
|:---|:---|
|`disconnect("element");`|Removes all the connections of the element named *element*.|
|`disconnect("element1", "port1", "element2", "port2");`|Removes the connection between *port1* of *element1* and *port2* of *element2*.|

**Example**
Disconnect the port 1 of *straight waveguide_1* from the port 2 of *coupler_1*.

```msf
disconnect("straight waveguide_1", "port 1", "coupler_1", "port 2");
```

**See also**
[`connect`](connect.md)
