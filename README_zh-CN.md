# SimWorks 脚本命令文档仓库

该仓库为脚本命令文档发行版库。仓库中的文档和资源与网站发行版一致。

# 基本语法概述

基本语法部分对软件脚本语言的数据类型、流程控制结构、用户自定义函数等基本要素进行了介绍，并对各类内置数学、物理函数的用法进行了说明。


## 变量和常量

本节介绍基本数据类型和操作规则。我们提供了多种功能强大的数据类型和相应的操作指令，供用户处理不同类型的数据。此外，为了方便使用，还预定义了一些常用的数学和物理常数以及特殊字符。

[查看更多>>](src/Basic_Syntax/script-variables/script-variables-overview-zh.md)

## 函数

本节介绍了用户自定义函数和用于处理复杂物理问题的高级内置分析函数。

[查看更多>>](src/Basic_Syntax/functions/functions-overview-zh.md)

## 数据的导入和导出

本节介绍有关数据初始化、导入和导出的功能。

[查看更多>>](src/Basic_Syntax/data-input-and-output/data-input-and-output-overview-zh.md)

## 程序控制流程

本节介绍了用于控制程序流程的函数。

[查看更多>>](src/Basic_Syntax/program-control-flow/program-control-flow-overview-zh.md)

## 基本操作

本节介绍基本操作，包括对变量的各种操作、文件操作和数据类型转换。

[查看更多>>](src/Basic_Syntax/basic-operations/basic-operations-overview-zh.md)

## 基础数学

本节介绍三角函数、对数函数、指数函数、幂函数等各类基本初等函数以及基础的数学操作。

[查看更多>>](src/Basic_Syntax/basic-maths/basic-maths-overview-zh.md)

## 高等数学

本节介绍了数值积分与差分、插值和傅立叶分析中使用的函数。

[查看更多>>](src/Basic_Syntax/advanced-maths/advanced-maths-overview-zh.md)

## 矩阵运算

本节介绍了在线性代数和求解方程中使用的函数。

[查看更多>>](src/Basic_Syntax/matrix-calculations/matrix-calculations-overview-zh.md)

## 本地预览

```bash
npm install
npm start
```

默认入口：

http://127.0.0.1:4175/knowledge-base/Script-Commands_script-commands-overview?source=SCRIPT_COMMANDS

- 启动时读取 `src/catalog.json` 与 `src/**/*.md`
- 保存 `.md` / `catalog.json` 后自动刷新
- 可通过 `?lang=en-US` 切换英文；`PORT` 环境变量可改端口（默认 `4175`）

## 文档校验

```bash
npm run lint
npm run fix
```
