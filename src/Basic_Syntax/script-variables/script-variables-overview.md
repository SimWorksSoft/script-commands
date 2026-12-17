---
title: Script Variables
description: This section introduces various powerful data types and corresponding operations provided for users to process different kinds of data. Furthermore, some commonly-used mathematical and physical constants and special characters are predefined for convenient usage.
keywords: Matrix,String,Struct,Cell,Dataset,Script variables,Data type,Pi,Operation rule,Light speed,Physical constant,Mathematical constant,Special character,Predefined character
businessId: Script-Commands_script-variables
language: en-US
sort:
published: true
date: 2024-02-18T01:32:34.206Z
tags: data_types_and_operation_rules, basic syntax
editor: markdown
dateCreated: 2024-01-05T08:20:59.367Z
---

# Script Variables

**This section introduces the basic data types and operation rules. We provide various powerful data types and corresponding operations for users to process different kinds of data. Furthermore, some commonly-used mathematical and physical constants and special characters are predefined for convenient usage.**

## variable

- [`number`](number.md)
- [`matrix`](matrix.md)
- [`string`](string.md)
- [`struct`](struct.md)
- [`rmfield`](rmfield.md)
- [`cell`](cell.md)
- [`num2str`](num2str.md)
- [`str2num`](str2num.md)
- [`line continuation ( ... )`](line-continuation.md)

## dataset

The dataset is composed of data(i.e. attributes of the dataset) and coordinate axes(i.e. parameters of the dataset) defined by `matrixdataset` or `unstructureddataset` function, which is mainly used to manage build-in data in the software. 

A basic dataset's format including:

|data name	| type | dimensionality |
|:---|:---|:---|
|attribute | double or complex-data| parameters' meshgrid |
|parameter | double| 1 |

The following part introduces some basic operations about dataset such as creation, data addition, data query and units setting.  

- [`matrixdataset`](matrixdataset.md)
- [`rectilineardataset`](rectilineardataset.md)
- [`unstructureddataset`](unstructureddataset.md)
- [`addparameter`](addparameter.md)
- [`addattribute`](addattribute.md)
- [`members`](members.md)
- [`.`](dot-operator.md)
- [`setparameterunit`](setparameterunit.md)

## global and local variable

- [`global`](global.md)
- [`local`](local.md)
- [`getglobalvariable`](getglobalvariable.md)
- [`static variable`](static-variable.md)

## Special constants

- [`constants`](constants.md)
- [`characters`](characters.md)
