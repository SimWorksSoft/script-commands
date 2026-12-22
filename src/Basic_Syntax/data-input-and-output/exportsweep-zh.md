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
**描述**
将 S 矩阵扫描任务中的 S 矩阵结果导出为 Touchstone 格式文件。

该函数不返回任何数据。如果同名文件已存在，则会覆盖现有文件。

**语法**
|代码| 功能 |
|:---|:---|
|`exportsweep("sweep_name", "file_name", "touchstone");`| 将指定 S 矩阵扫描任务中的 S 矩阵结果导出到当前工作目录中指定名称的文件。"format" 参数只能为 "touchstone"；若省略，则默认使用 "touchstone"。 |

**示例**

```msf
# Export S-matrix data to a Touchstone file called data.s8p.
exportsweep("s-matrix sweep", "data.s8p", "touchstone");
```

**另见**
[`save`](save-zh.md), [`savedatafile`](savedatafile-zh.md), [`savematlabmatfile`](savematlabmatfile-zh.md)
