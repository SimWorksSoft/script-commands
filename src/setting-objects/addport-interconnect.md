---
title: addport (Interconnect)
description: Adds a port to the specified compound element. This command does not apply to primitive elements.
keywords: addport (Interconnect),Setting Objects,对象设置
businessId: Script-Commands_addport-interconnect
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addport (Interconnect)

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Adds a port to the specified compound element. This command does not apply to primitive elements.

**Syntax**
|Code|Function|
|:---|:---|
|`addport("element", "port", "type", "data", "position", location);`|Adds a port with the specified properties to the specified compound element. Returns the name of the created port.|

The meanings of the parameters in the above tabulation are illustrated as following:

| name | type | default | description |
|:---|:---|:---|:---|
| element | string | - | Name of the compound element to add a port to. |
| port | string | - | Name of the port to add. It will be modified if a port with the same name already exists. |
| type | string | - | Type of the port. Options are *Bidirectional*, *Input*, *Output*, and *Analyzer Input*. |
| data | string | - | Data type of the port. Options are *Variant*, *Optical Signal*, *Electrical Signal*, and *Digital Signal*. |
| position | string | Left (optional) | Position of the port on the element. Options are *Top*, *Bottom*, *Left*, and *Right*. |
| location | number | 0 (optional) | Location of the port as a ratio, in the range [0, 1]. Values outside the range are truncated. |

**Example**

```msf
# Add an input port for optical signals to the compound element named COMPOUND_1.
addport("COMPOUND_1", "port 1", "input", "optical signal");

# Add an output port for electrical signals to the compound element named COMPOUND_1, with the specified position and location.
addport("COMPOUND_1", "port 2", "output", "electrical signal", "right", 0.5);
```

**See also**
[`autoarrange`](autoarrange.md), [`getports`](../getting-data/getports.md)
