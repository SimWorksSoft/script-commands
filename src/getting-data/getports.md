---
title: getports
description: Returns the ports of the specified element.
keywords: getports,Getting Data,数据获取
businessId: Script-Commands_getports
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: getting-data
editor: markdown
dateCreated: 2022-06-14T08:40:10.224Z
---

# getports

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Returns the ports of the specified element.

**Syntax**
|Code|Function|
|:---|:---|
|`getports("element_name")`|Returns all the ports of the element named *element_name*.|
|`getports("element_name", "data")`|Returns the ports of the specified data type. |
|`getports("element_name", "", "type")`|Returns the ports of the specified port type. |
|`getports("element_name", "data", "type")`|Returns the ports of the specified data type and port type. |

The meanings of the parameters in the above tabulation are illustrated as following:

| name | type | description |
|:---|:---|:---|
| element_name | string | Name of the element. |
| data | string | Filters the port data type; an empty string means no restriction. Options are *Optical signal* (can be abbreviated as *optical*), *Electrical signal* (*electrical*), *Digital signal* (*digital*), and *Electrical node*. |
| type | string | Filters the port type. Options are *Input*, *Output*, *Analyzer Input*, and *Bidirectional*. |

**Example**

```msf
getports("coupler_1")   # List all ports of an element.
```

Result:
```msf
val =
port 1
port 2
port 3
port 4
```

**See also**
[`addport`](../setting-objects/addport-interconnect.md)
