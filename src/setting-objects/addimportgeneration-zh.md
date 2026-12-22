---
title: addimportgeneration
description: 介绍对象设置中 `addimportgeneration` 命令的用途、语法和示例。
keywords: addimportgeneration,Setting Objects,对象设置
businessId: Script-Commands_addimportgeneration
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: setting-objects
editor: markdown
dateCreated: 2022-06-14T08:40:47.121Z
---

# addimportgeneration

[`FDCharge`](https://simworks.net/solver/FDCharge)

**描述**

此命令向 *FD 电荷输运（FDCharge）求解器* 添加一个导入产生率对象，用于将光生载流子产生率作为源项引入。

**语法**

|代码|功能|
|:---|:---|
|`addimportgeneration;`| 添加一个具有默认属性的导入产生率对象。使用此命令前，仿真环境中必须已存在 FDCharge 求解器。|
|`addimportgeneration(x_pos, y_pos, z_pos);`|添加一个具有指定中心位置 *x_pos*、*y_pos*、*z_pos*（单位：m）的导入产生率对象。使用此命令前，仿真环境中必须已存在 FDCharge 求解器。|

**示例**

```msf
addfdcharge
# Add an import generation object
addimportgeneration;
```

**另见**
[`addfdcharge`](../simulation/addfdcharge-zh.md)
