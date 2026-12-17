---
title: addelement
description: Adds an element of the specified type from the element library to the current group scope. This function does not return any data.
keywords: addelement,Setting Objects,对象设置
businessId: Script-Commands_addelement
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addelement

[`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Adds an element of the specified type from the element library to the current group scope. This function does not return any data.

**Syntax**
|Code|Function|
|:---|:---|
|`addelement("element_type");`|Adds an element of type *element_type* from the element library to the current group scope.|

**Example**
The following script commands will add a waveguide coupler to the simulation environment and edit its properties.

```msf
addelement("Waveguide Coupler");
element_name = "coupler_1";
set("name", element_name);
set("x position", 0);
set("y position", 0);
set("coupling coefficient 1", 0.3);
```

**See also**
[`createcompound`](createcompound.md)
