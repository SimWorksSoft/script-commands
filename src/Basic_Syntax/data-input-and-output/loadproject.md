---
title: loadproject
description: Loads a project file according to the file path.
keywords: loadproject,Data Input and Output,数据的导入和导出
businessId: Script-Commands_loadproject
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# loadproject

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Loads a project file according to the file path.

**Syntax**
|Code | Function |
|:---|:---|
|`loadproject('file_path');`|Loads a project file according to the *'file_path'*.|

**Example**
```msf
loadproject('F:\projects\new_project.mpps');
```

**See also**
[`saveproject`](saveproject.md)
