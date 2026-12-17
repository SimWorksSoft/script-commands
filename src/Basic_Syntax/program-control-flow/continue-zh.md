---
title: continue
description: 介绍程序控制流程中 `continue` 命令的用途、语法和示例。
keywords: continue,Program Control Flow,程序控制流程
businessId: Script-Commands_continue
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# continue

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
Terminates the current iteration and starts the next iteration of `for` or `while` loop.

**Syntax** 
The `continue` statement forces execution of the next iteration of the inner-most `for` or `while` loop to begin immediately. 
```msf
continue;
```

**Example**  
```msf
for  i = 1:4
    
    if i == 2
        continue;
    end
    printf("i = %d\n", i);
end
```
Result:
```msf
i = 1
i = 3
i = 4
```
**See also**
[`break`](break-zh.md)
