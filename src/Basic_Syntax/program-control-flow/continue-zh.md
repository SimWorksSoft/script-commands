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
**描述**
终止当前迭代，并开始 `for` 或 `while` 循环的下一次迭代。

**语法** 
`continue` 语句强制立即开始最内层 `for` 或 `while` 循环的下一次迭代。
```msf
continue;
```

**示例**  
```msf
for  i = 1:4
    
    if i == 2
        continue;
    end
    printf("i = %d\n", i);
end
```
结果：
```msf
i = 1
i = 3
i = 4
```
**另见**
[`break`](break-zh.md)
