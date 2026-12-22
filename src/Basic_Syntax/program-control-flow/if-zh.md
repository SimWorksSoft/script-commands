---
title: if
description: 介绍程序控制流程中 `if` 命令的用途、语法和示例。
keywords: if,Program Control Flow,程序控制流程
businessId: Script-Commands_if
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# if

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**
如果条件为真，则执行语句。

**语法**
(1) 如果 `expression` 为真，则执行 `statements`。
```msf
if expression
    statements
end
```

或
```msf
if (expression){
    statements
}
```

(2) 如果 `expression` 为真，则执行 `statements_1`；否则，执行 `statements_2`。
```msf
if  expression
    statements_1
else
    statements_2
end
```

或

```msf
if (expression){
    statements_1
}
else{
    statements_2
}
```

(3) 如果 `expression_k` 为真，则执行 `statements_k`。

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

或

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

**示例**  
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

或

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

结果：

```msf
val =
true-3
```
**另见**
[`while`](while-zh.md), [`for`](for-zh.md)
