---
title: connect
description: Connects one element to another via the specified ports.
keywords: connect,Setting Objects,对象设置
businessId: Script-Commands_connect
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# connect

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Connects one element to another via the specified ports.

**Syntax**
|Code|Function|
|:---|:---|
|`connect("element1", "port1", "element2", "port2");`|Connects *port1* of *element1* to *port2* of *element2*.|

**Example**
Connect the port 1 of *straight waveguide_1* to the port 2 of *coupler_1*.

```msf
connect("straight waveguide_1", "port 1", "coupler_1", "port 2");
```

**See also**
[`disconnect`](disconnect.md)
