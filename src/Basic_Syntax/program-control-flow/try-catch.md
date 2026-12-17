---
title: try, catch
description: The try and catch statements form a control flow construct for error handling.
keywords: try, catch,Program Control Flow,程序控制流程
businessId: Script-Commands_try-catch
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# try, catch

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**

The `try` and `catch` statements form a control flow construct for error handling.

The `try` statement defines a block of code that is tested for errors during execution. If an error is detected while executing commands within the `try` block, the `try` statement is immediately exited.

The `catch` statement defines a block of code to be executed when an error occurs. It is optional. If a `catch` block is present, the program automatically executes the commands in it when an error occurs.

Both syntax forms support nesting of `try` and `catch`. 

**Syntax**

|Code| Function |
|:---|:---|
|`try`|Executes commands in the `try` block and checks errors.|
|`catch`|Catches the error messages from `try` block and processes error messages according to the `catch` block.|

1. Execute the code block following `try`. If an error occurs, the `try` statement continues in one of two ways, and finally ends with `end`:
- No `catch` statement: exit the `try` statement and continue executing the script after `end`.
- A `catch` statement exists: when an error occurs, store the error message in the variable after `catch` (e.g., `error_message`), then execute the subsequent code block of `catch` (if any); if none, directly continue executing the script after `end`.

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

2. Execute the code block inside `{}` following `try`. If an error occurs, one of two cases applies:
- No `catch` statement: exit the `try` block and continue executing the script after the closing `}`.
- A `catch` statement exists: when an error occurs, store the error message in the variable inside the parentheses after `catch` (e.g., `error_message`), then continue executing the subsequent script.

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

**Example**  

Example 1:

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

Result:

```msf
err = 
'a' is undefined function or variable
```

Example 2:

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

Result:

```msf
inner = 
'z' is undefined function or variable
```

**See also**
[`if`](if.md), [`while`](while.md)
