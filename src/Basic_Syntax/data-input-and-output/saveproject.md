---
title: saveproject
description: Saves the project file according to the file path.
keywords: saveproject,Data Input and Output,数据的导入和导出
businessId: Script-Commands_saveproject
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# saveproject

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Saves the project file according to the file path.

**Syntax**
|Code | Function |
|:---|:---|
|`saveproject;`|Saves current project.|
|`saveproject('file_path');`|Saves the project file to the location specified by *'file_path'*.|

**Example**
```msf
saveproject('F:\projects\new_project.mpps');
```

**See also**
[`loadproject`](loadproject.md)
