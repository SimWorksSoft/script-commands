---
title: system
description: Executes operating system commands.
keywords: system,Basic Operations,基本操作
businessId: Script-Commands_system
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: basic-operations
editor: markdown
dateCreated: 2022-12-27T02:32:51.069Z
---

# system

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Executes operating system commands. 

**Syntax**
|Code| Function|
|:---|:---|
|`out = system( COMMAND )`|The `system` function behaves like the the UNIX system call. The string argument to `system`, COMMAND, is passed directly to the operating system command-line shell for execution. The program waits until the system call is finished.|

**Example**
On Linux operating system, the following code will allow the user to edit (create) the file test.r. 

```msf
system( 'vi test.r' )
```

The following code will then load the result of the vi process.
```msf
load('test.r');
```

On Windows operating system, the following code can be used to start the notepad program.

```msf
system('notepad')
```
