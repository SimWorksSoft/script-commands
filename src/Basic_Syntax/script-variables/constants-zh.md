---
title: constants
description: 介绍变量和常量中 `constants` 命令的用途、语法和示例。
keywords: constants,Script Variables,变量和常量
businessId: Script-Commands_constants
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: script-variables
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# constants

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
脚本库预定义了一些常用的数学和物理常量，无需提前定义即可直接使用。如需重新使用这些常量名称，可以在脚本中重新定义它们。

下表列出了脚本库提供的常量：

|符号|命令|数值|单位|含义|
|:---|:---|:---|:---|:---|
|$\pi$|pi|3.14159265359||圆周率 $\pi$|
|$c$|c|2.99792458e8|$m \cdot {s^{-1}}$|真空中的光速|
|$\varepsilon0$|eps0|8.8541878128e-12|$F \cdot {m^{-1}}$|真空介电常数|
|$\mu0$|mu0|1.25663706212e-6|$N \cdot {A^{-2}}$|真空磁导率|
|$h$|h|6.62607015e-34|$J\cdot s$|普朗克常量|
|$\hbar$|hbar|1.054571800e-34|$J\cdot s$|约化普朗克常量|
|$e$|e|1.602176634e-19|$C$|元电荷（电子电荷量）|
