---
title: what
description: Shows what functions are active in the workspace.
keywords: what,Basic Operations,基本操作
businessId: Script-Commands_what
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# what

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Shows what functions are active in the workspace.

**Syntax**
|Code|Function|
|:---|:---|
|`what($$)`|Shows the names of the functions in the global workspace.|
|`what(STRUCT)`|Shows what functions are in a struct. `what` returns a string matrix of all the names of functions in a struct. If the argument is `$$` (most common usage) then the names of the functions in the global workspace are returned.|      

**See also**  
[`who`](who.md)
