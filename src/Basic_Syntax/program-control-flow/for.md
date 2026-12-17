---
title: for
description: Executes the statements for each element that meets the requirement.
keywords: for,Program Control Flow,程序控制流程
businessId: Script-Commands_for
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# for

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Executes the statements for each element that meets the requirement.

**Syntax**
Iterates over each element in a value set.

```msf
for element = values
    statements;
end
```

Executes statements based on explicit initialization, condition checking, and increment expressions.

```msf
for (init; condition; increment){
    statements;
}
```

**Example**  
```msf
x = ["a", "sample", "string"];
for i = x
    printf ("%s ", i); 
end
```

or

```msf
x = ["a", "sample", "string"];
for (i = 1; i <= length(x); i = i + 1){
    printf("%s ", x(i));
}
```

Result:
```msf
a sample string 
```

**See also**
[`if`](if.md), [`while`](while.md)
