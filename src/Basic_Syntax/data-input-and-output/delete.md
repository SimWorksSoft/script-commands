---
title: delete
description: Deletes the selected objects.
keywords: delete,Data Input and Output,数据的导入和导出
businessId: Script-Commands_delete
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# delete

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
[`clear`](clear.md)
