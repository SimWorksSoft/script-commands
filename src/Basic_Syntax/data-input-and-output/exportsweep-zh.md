---
title: exportsweep
description: 介绍数据的导入和导出中 `exportsweep` 命令的用途、语法和示例。
keywords: exportsweep,Data Input and Output,数据的导入和导出
businessId: Script-Commands_exportsweep
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# exportsweep

[`FDTD`](https://simworks.net/solver/FDTD) · [`EME`](https://simworks.net/solver/EME)
**Description**
Exports S-matrix results from an S-matrix sweep task as Touchstone format files.

This function does not return any data. If a file with the same name already exists, the existing file will be overwritten.

**Syntax**
|Code| Function |
|:---|:---|
|`exportsweep("sweep_name", "file_name", "touchstone");`| Exports S-matrix results from the specified S-matrix sweep task to a file with specified file name in the current working directory. The "format" argument can only be "touchstone". If omitted, "touchstone" is used. |

**Example**

```msf
# Export S-matrix data to a Touchstone file called data.s8p.
exportsweep("s-matrix sweep", "data.s8p", "touchstone");
```

**See also**
[`save`](save-zh.md), [`savedatafile`](savedatafile-zh.md), [`savematlabmatfile`](savematlabmatfile-zh.md)
