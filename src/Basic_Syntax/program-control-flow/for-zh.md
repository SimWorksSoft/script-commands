---
title: for
description: 介绍程序控制流程中 `for` 命令的用途、语法和示例。
keywords: for,Program Control Flow,程序控制流程
businessId: Script-Commands_for
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# for

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
对满足条件的每个元素执行语句。

**语法**
遍历值集合中的每个元素。

```msf
for element = values
    statements;
end
```

根据显式的初始化、条件判断和递增表达式执行语句。

```msf
for (init; condition; increment){
    statements;
}
```

**示例**  
```msf
x = ["a", "sample", "string"];
for i = x
    printf ("%s ", i); 
end
```

或

```msf
x = ["a", "sample", "string"];
for (i = 1; i <= length(x); i = i + 1){
    printf("%s ", x(i));
}
```

结果：
```msf
a sample string 
```

**另见**
[`if`](if-zh.md), [`while`](while-zh.md)
