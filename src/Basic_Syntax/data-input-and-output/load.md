---
title: load
description: Loads a script file according to the file path.
keywords: load,Data Input and Output,数据的导入和导出
businessId: Script-Commands_load
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# load

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)

**Description**  
Loads a script file according to the file path. 

In the script command window, directly typing a script name (without the `load` command) will load and run the script from the current folder. This is equivalent to `load("filename");` followed by execution.

**Syntax**  

| Code | Function |
|:---|:---|
| `load('file_path');` | Loads a script file from the specified *`file_path`*. |

**Example**

```msf
load('D:\scripts\setup.msf');           # Load a script file
# or
setup                   # Load and run a script named "setup"
```

**See also**
[`loadproject`](loadproject.md)
