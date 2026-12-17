---
title: loadproject
description: 介绍数据的导入和导出中 `loadproject` 命令的用途、语法和示例。
keywords: loadproject,Data Input and Output,数据的导入和导出
businessId: Script-Commands_loadproject
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# loadproject

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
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
[`saveproject`](saveproject-zh.md)
