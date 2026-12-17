---
title: exportsweep
description: Exports S-matrix results from an S-matrix sweep task as Touchstone format files.
keywords: exportsweep,Data Input and Output,数据的导入和导出
businessId: Script-Commands_exportsweep
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# exportsweep

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`EME`](https://simworks.net/en/solver/EME)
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
[`save`](save.md), [`savedatafile`](savedatafile.md), [`savematlabmatfile`](savematlabmatfile.md)
