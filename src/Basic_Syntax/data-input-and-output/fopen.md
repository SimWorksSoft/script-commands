---
title: fopen
description: Opens the designated file.
keywords: fopen,Data Input and Output,数据的导入和导出
businessId: Script-Commands_fopen
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# fopen

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Opens the designated file.

**Syntax**
|Code|Function|
|:---|:---|
|`file_id = fopen('file_path');`|Opens the file according to the designated path. The output *file_id* is the number used to identify the opened file.|
|`file_id = fopen('file_path', 'access_type');`|Opens the file according to the designated access type. The output *file_id* is the number used to identify the opened file.|

The `fopen` functions allows user to specify the file access mode. The allowed file access modes are as follows:

|Access type string|Description|
|:---|:---|
|'r'|Opens a file for reading. The file to be opened must exist.|
|'w'|Opens an existing file or creates a new file for writing. The existing contents will be covered.|
|'a'|Opens an existing file or creates a new file for appending. The new contents will be written after the existing contents.|
|'r+'|Opens a file for reading and writing and the file must exist. The existing contents will be covered.|
|'w+'|Opens an existing file or creates a new file for reading and writing. The existing contents will be covered.|
|'a+'|Opens an existing file or creates a new file for reading and appending. The new contents will be written after the existing contents.|

**See also**
[`fclose`](fclose.md)
