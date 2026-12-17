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

**This section introduces the basic data types and operation rules. We provide various powerful data types and corresponding operations for users to process different kinds of data. Furthermore, some commonly-used mathematical and physical constants and special characters are predefined for convenient usage.**

## variable

- [`number`](number-zh.md)
- [`matrix`](matrix-zh.md)
- [`string`](string-zh.md)
- [`struct`](struct-zh.md)
- [`rmfield`](rmfield-zh.md)
- [`cell`](cell-zh.md)
- [`num2str`](num2str-zh.md)
- [`str2num`](str2num-zh.md)
- [`line continuation ( ... )`](line-continuation-zh.md)

## dataset

The dataset is composed of data(i.e. attributes of the dataset) and coordinate axes(i.e. parameters of the dataset) defined by `matrixdataset` or `unstructureddataset` function, which is mainly used to manage build-in data in the software. 

A basic dataset's format including:

|data name	| type | dimensionality |
|:---|:---|:---|
|attribute | double or complex-data| parameters' meshgrid |
|parameter | double| 1 |

The following part introduces some basic operations about dataset such as creation, data addition, data query and units setting.  

- [`matrixdataset`](matrixdataset-zh.md)
- [`rectilineardataset`](rectilineardataset-zh.md)
- [`unstructureddataset`](unstructureddataset-zh.md)
- [`addparameter`](addparameter-zh.md)
- [`addattribute`](addattribute-zh.md)
- [`members`](members-zh.md)
- [`.`](dot-operator-zh.md)
- [`setparameterunit`](setparameterunit-zh.md)

## global and local variable

- [`global`](global-zh.md)
- [`local`](local-zh.md)
- [`getglobalvariable`](getglobalvariable-zh.md)
- [`static variable`](static-variable-zh.md)

## Special constants

- [`constants`](constants-zh.md)
- [`characters`](characters-zh.md)
