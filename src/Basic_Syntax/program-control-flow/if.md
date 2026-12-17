---
title: if
description: If the condition is true, executes statements.
keywords: if,Program Control Flow,程序控制流程
businessId: Script-Commands_if
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# if

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
If the condition is true, executes statements.

**Syntax**
(1) If the expression is true, executes statements.
```msf
if expression
    statements
end
```

or
```msf
if (expression){
    statements
}
```

(2) If the expression is true, executes statements_1. Otherwise, executes statements_2.
```msf
if  expression
    statements_1
else
    statements_2
end
```

or

```msf
if (expression){
    statements_1
}
else{
    statements_2
}
```

(3)If the expression_k is true, executes the statements_k.

```msf
if expression_1
    statements_1
elseif expression_2
    statements_2
...
elseif expression_k
    statements_k
else
    statements_k+1
end
```

or

```msf
if (expression_1){
    statements_1
}
elseif (expression_2){
    statements_2
}
...
elseif (expression_k){
    statements_k
}
else{
    statements_k+1
}
```

**Example**  
```msf
if  0
    'true-1'
elseif 0
    'true-2'
elseif 1
    'true-3'
else
    'else-part'
end 
```

or

```msf
if  (0){
    'true-1'
}
elseif (0){
    'true-2'
}
elseif (1){
    'true-3'  
}
else{
    'else-part'    
}
```

Result:

```msf
val =
true-3
```
**See also**
[`while`](while.md), [`for`](for.md)
