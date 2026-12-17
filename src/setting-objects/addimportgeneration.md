---
title: addimportgeneration
description: This command adds an import generation object to the _FD Charge Transport (FDCharge) Solver_ to introduce the optically generated carrier generation rate as a...
keywords: addimportgeneration,Setting Objects,对象设置
businessId: Script-Commands_addimportgeneration
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addimportgeneration

[`FDCharge`](https://simworks.net/en/solver/FDCharge)
**Description**

This command adds an import generation object to the _FD Charge Transport (FDCharge) Solver_ to introduce the optically generated carrier generation rate as a source term.

**Syntax**

|Code|Function|
|:---|:---|
|`addimportgeneration;`| Adds an import generation object with default properties. A FDCharge solver must exist in the simulation before using this command.|
|`addimportgeneration(x_pos, y_pos, z_pos);`|Adds an import generation object with designated center position *x_pos*, *y_pos*, *z_pos*(unit: m). A FDCharge solver must exist in the simulation before using this command.|

**Example**

```msf
addfdcharge
# Add an import generation object
addimportgeneration;
```
**See also**
[`addfdcharge`](../simulation/addfdcharge.md)
