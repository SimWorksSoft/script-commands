---
title: 变量和常量
description: 介绍脚本支持的数据类型及其操作，以及预定义的数学与物理常量和特殊字符。
keywords: Matrix,String,Struct,Cell,Dataset,Script variables,Data type,Pi,Operation rule,Light speed,Physical constant,Mathematical constant,Special character,Predefined character
businessId: Script-Commands_script-variables
language: zh-CN
sort:
published: true
date: 2024-02-18T01:32:34.206Z
tags: data_types_and_operation_rules, basic syntax
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# 变量和常量

**本节介绍基本数据类型和运算规则。我们提供了多种功能强大的数据类型及相应操作，便于用户处理各类数据。此外，还预定义了一些常用的数学和物理常量以及特殊字符，方便直接使用。**

## 变量

- [`number`](number-zh.md)
- [`matrix`](matrix-zh.md)
- [`string`](string-zh.md)
- [`struct`](struct-zh.md)
- [`rmfield`](rmfield-zh.md)
- [`cell`](cell-zh.md)
- [`num2str`](num2str-zh.md)
- [`str2num`](str2num-zh.md)
- [`line continuation ( ... )`](line-continuation-zh.md)

## 数据集

数据集由通过 `matrixdataset` 或 `unstructureddataset` 函数定义的数据（即数据集的属性）和坐标轴（即数据集的参数）组成，主要用于管理软件中的内置数据。

基本数据集的格式如下：

|数据名称|类型|维度|
|:---|:---|:---|
|属性（attribute）|双精度实数或复数数据|参数的网格（meshgrid）|
|参数（parameter）|双精度实数（double）|1|

以下部分介绍数据集的一些基本操作，包括创建、数据添加、数据查询和单位设置等。

- [`matrixdataset`](matrixdataset-zh.md)
- [`rectilineardataset`](rectilineardataset-zh.md)
- [`unstructureddataset`](unstructureddataset-zh.md)
- [`addparameter`](addparameter-zh.md)
- [`addattribute`](addattribute-zh.md)
- [`members`](members-zh.md)
- [`.`](dot-operator-zh.md)
- [`setparameterunit`](setparameterunit-zh.md)

## 全局变量与局部变量

- [`global`](global-zh.md)
- [`local`](local-zh.md)
- [`getglobalvariable`](getglobalvariable-zh.md)
- [`static variable`](static-variable-zh.md)

## 特殊常量

- [`constants`](constants-zh.md)
- [`characters`](characters-zh.md)
