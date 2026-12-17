---
title: removeallportmodes
description: Removes all Port×Mode rows from an S-matrix sweep, which is the Remove All PortModes action in the GUI.
keywords: removeallportmodes,Setting Objects,对象设置
businessId: Script-Commands_removeallportmodes
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# removeallportmodes

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`EME`](https://simworks.net/en/solver/EME)
**Description**
Removes all Port×Mode rows from an S-matrix sweep, which is the *Remove All PortModes* action in the GUI.

**Syntax**
|Code|Function|
|:---|:---|
|`removeallportmodes('name');`|Removes all Port×Mode rows from an S-matrix sweep.|

**Example**
```msf
removeallportmodes('sparams');
```

**See also**
[`loadfullportmodes`](loadfullportmodes.md), [`removesweepparameter`](removesweepparameter.md)
