---
title: try, catch
description: 介绍程序控制流程中 `try, catch` 命令的用途、语法和示例。
keywords: try, catch,Program Control Flow,程序控制流程
businessId: Script-Commands_try-catch
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# try, catch

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)
**描述**

`try` 和 `catch` 语句构成用于错误处理的控制流结构。

`try` 语句定义了一个在执行期间用于检测错误的代码块。如果在执行 `try` 块中的命令时检测到错误，则会立即退出 `try` 语句。

`catch` 语句定义了在发生错误时要执行的代码块。该语句是可选的。如果存在 `catch` 块，当发生错误时，程序会自动执行其中的命令。

两种语法形式均支持 `try` 和 `catch` 的嵌套。

**语法**

|代码| 功能 |
|:---|:---|
|`try`|执行 `try` 块中的命令并检查错误。|
|`catch`|捕获来自 `try` 块的错误信息，并根据 `catch` 块中的代码进行处理。|

1. 执行 `try` 后的代码块。如果发生错误，`try` 语句按以下两种方式之一继续执行，并最终以 `end` 结束：
- 无 `catch` 语句：退出 `try` 语句，继续执行 `end` 之后的脚本。
- 存在 `catch` 语句：当发生错误时，将错误信息存储到 `catch` 后的变量（例如 `error_message`）中，然后执行 `catch` 的后续代码块（如有）；若无后续代码块，则直接继续执行 `end` 之后的脚本。

```msf
try
    commands;
end
...

# or
try
    commands_1;
catch error_message
    commands_2;
end
```

2. 执行 `try` 后 `{}` 内的代码块。如果发生错误，按以下两种情况之一处理：
- 无 `catch` 语句：退出 `try` 块，继续执行右花括号 `}` 之后的脚本。
- 存在 `catch` 语句：当发生错误时，将错误信息存储到 `catch` 后括号内的变量（例如 `error_message`）中，然后继续执行后续脚本。

```msf
try{
    commands;
}

# or
try{
    commands_1;
} 
catch(error_message)
commands_2;
```

**示例**  

示例 1：

```msf
try
    a
catch err
    D = 4;
end
err

# or
try{
    a
} 
catch(err)
err
D = 4;
```

结果：

```msf
err = 
'a' is undefined function or variable
```

示例 2：

```msf
try
    x = 10;
    try
        y = z;
    catch inner_err
        inner = inner_err;
        inner
    end
end

# or
try{
    x = 10;
    try{
        y = z;
        } 
    catch(inner_err)
    inner = inner_err;
    inner
    }
```

结果：

```msf
inner = 
'z' is undefined function or variable
```

**另见**
[`if`](if-zh.md), [`while`](while-zh.md)
