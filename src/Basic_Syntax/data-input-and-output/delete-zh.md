---
title: delete
description: 介绍数据的导入和导出中 `delete` 命令的用途、语法和示例。
keywords: delete,Data Input and Output,数据的导入和导出
businessId: Script-Commands_delete
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# delete

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Deletes the selected objects.

**Syntax**
|Code| Function |
|:---|:---|
|`delete;`| Deletes the selected objects.|
|`delete('object_name');`| Deletes the object named *'object_name'*.|

**Example**

Delete the index monitor named "new_index_monitor" of FDTD Solver.

```msf
delete('FDTD::new_index_monitor');
```

**See also**
[`clear`](clear-zh.md)
