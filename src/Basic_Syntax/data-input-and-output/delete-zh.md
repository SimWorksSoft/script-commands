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
**描述**
删除选中的对象。

**语法**
|代码| 功能 |
|:---|:---|
|`delete;`| 删除选中的对象。|
|`delete('object_name');`| 删除名为 *'object_name'* 的对象。|

**示例**

删除 FDTD 求解器中名为 "new_index_monitor" 的折射率监视器。

```msf
delete('FDTD::new_index_monitor');
```

**另见**
[`clear`](clear-zh.md)
