---
title: tmpnam
description: Generates temporary file name.
keywords: tmpnam,Basic Operations,基本操作
businessId: Script-Commands_tmpnam
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# tmpnam

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Generates temporary file name.

**Syntax**
|Code| Function|
|:---|:---|
|`out = tmpnam( )`|Returns a string that is not the name of an existing file. `tmpnam` generates a different name each time it is called. |

**See also**
[`fopen`](../data-input-and-output/fopen.md), [`fclose`](../data-input-and-output/fclose.md), [`fread`](../data-input-and-output/fread.md), [`write`](../data-input-and-output/write.md), [`fprintf`](../data-input-and-output/fprintf.md)
