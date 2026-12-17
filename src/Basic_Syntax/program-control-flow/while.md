---
title: while
description: While the expression is true, executes the statement.
keywords: while,Program Control Flow,程序控制流程
businessId: Script-Commands_while
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# while

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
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
[`if`](if.md), [`for`](for.md)
