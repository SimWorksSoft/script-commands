---
title: findstr
description: Finds the designated sub-string in the input string and returns corresponding information.
keywords: findstr,Basic Operations,基本操作
businessId: Script-Commands_findstr
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# findstr

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Finds the designated sub-string in the input string and returns corresponding information.

**Syntax**
|Code|Function|
|:---|:---|
|`findstr('sub_str', 'total_str');`|Finds the designated sub-string in the input string and returns a vector containing the order numbers of the first letters of sub-strings that meet the requirement.|

**Example**

```msf
total_str = 'This is a string.'

findstr('string', total_str)
```

Result:

```msf
total_str =
This is a string.  
val =
            11
```
**See also**
[`find`](find.md)
