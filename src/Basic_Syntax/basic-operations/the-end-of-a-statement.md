---
title: the end of a statement
description: A statement can end with ';' or empty. The return value will be printed when it ends with empty, and the return value will not be printed when it ends with ';'.
keywords: the end of a statement,Basic Operations,基本操作
businessId: Script-Commands_the-end-of-a-statement
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# the end of a statement

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
A statement can end with ';' or empty. The return value will be printed when it ends with empty, and the return value will not be printed when it ends with *';'*.

**Syntax**
|Code |Function|
|:---|:---|
|`statement`|The return value will be printed when ends with empty.|
|`statement;`|The return value will not be printed when ends with ';'.|

**Example**
```msf
b = 2

c = 3;
```

Result:
```msf
b =
             2

```
