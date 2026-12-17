---
title: saveproject
description: 介绍数据的导入和导出中 `saveproject` 命令的用途、语法和示例。
keywords: saveproject,Data Input and Output,数据的导入和导出
businessId: Script-Commands_saveproject
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# saveproject

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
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
[`loadproject`](loadproject-zh.md)
