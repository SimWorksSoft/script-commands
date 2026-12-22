---
title: system
description: 介绍基本操作中 `system` 命令的用途、语法和示例。
keywords: system,Basic Operations,基本操作
businessId: Script-Commands_system
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# system

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
执行操作系统命令。

**语法**
|代码| 功能|
|:---|:---|
|`out = system( COMMAND )`|`system` 函数的行为类似于 UNIX 系统调用。传递给 `system` 的字符串参数 COMMAND 会直接交由操作系统命令行 Shell 执行。程序会等待该系统调用执行完毕。|

**示例**
在 Linux 操作系统上，以下代码允许用户编辑（创建）文件 `test.r`。

```msf
system( 'vi test.r' )
```

随后，以下代码将加载 `vi` 编辑完成后的结果。
```msf
load('test.r');
```

在 Windows 操作系统上，以下代码可用于启动记事本程序。

```msf
system('notepad')
```
