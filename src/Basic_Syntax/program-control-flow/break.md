---
title: break
description: Breaks the for or while loop, the code after break sentence will not be executed.
keywords: break,Program Control Flow,程序控制流程
businessId: Script-Commands_break
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: program-control-flow
editor: markdown
dateCreated: 2022-12-13T07:15:13.580Z
---

# break

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Breaks the `for` or `while` loop, the code after `break` sentence will not be executed.

**Syntax**
Breaks the `for` or `while` loop.
```msf
break;
```

**Example**  
```msf
for  i = 1:100
    
    if i == 3 
        break;
    end
    printf("i = %d\n", i);
end
```

Result:
```msf
i = 1
i = 2
```

**See also**
[`continue`](continue.md)
