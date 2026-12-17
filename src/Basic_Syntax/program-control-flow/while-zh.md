---
title: while
description: 介绍程序控制流程中 `while` 命令的用途、语法和示例。
keywords: while,Program Control Flow,程序控制流程
businessId: Script-Commands_while
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# while

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**Description**
While the expression is true, executes the statement.

**Syntax**
While the expression is true, executes the statement.
```msf
while expression
    statement;
end
```

or
```msf
while (expression){
    statement;
}
```

**Example**  
```msf
i = 0;
while i <= 5
    printf("i = %d\n", i);
    i = i + 1;
end
```

or

```msf
i = 0;
while (i <= 5){
    printf("i = %d\n", i);
    i = i + 1;
}
```

Result:
```msf
i = 0
i = 1
i = 2
i = 3
i = 4
i = 5
```

**See also**
[`if`](if-zh.md), [`for`](for-zh.md)
