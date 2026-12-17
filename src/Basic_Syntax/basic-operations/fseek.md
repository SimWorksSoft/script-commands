---
title: fseek
description: Reposition a stream.
keywords: fseek,Basic Operations,基本操作
businessId: Script-Commands_fseek
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# fseek

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Reposition a stream.

**Syntax**
|Code| Function|
|:---|:---|
|`out = fseek ('file_name', offset )`|Sets the current position in file named 'file_name', a subsequent read will access data beginning at the new position. The new position is the location shifted by the specified number of characters relative to the beginning of file. The *offset* is the number of characters used to shift.|
|`out = fseek('file_name', offset, origin)`|Sets the current position in file named 'file_name', a subsequent read will access data beginning at the new position. The new position is the location shifted by the specified number of characters relative to the position *origin*. The *offset* is the number of characters used to shift.|

The *origin* can be:
- 'SEEK_SET' beginning of file (default)
- 'SEEK_CUR' current position
- 'SEEK_END' end of file

**See also**
[`fread`](../data-input-and-output/fread.md), [`fopen`](../data-input-and-output/fopen.md), [`fclose`](../data-input-and-output/fclose.md)
