---
title: 脚本命令概述
description: 汇总 SimWorks Finite Difference Solutions 与 SimWorks Interconnect 的脚本命令。脚本是产品内置的编程语言，用于将建模、仿真、分析和绘图写成可重复执行的代码；可按功能分类浏览，也可跳转字母序列表按命令名称查找。
keywords: 脚本命令,SimWorks Finite Difference Solutions,SimWorks Interconnect,脚本函数库,分类速查
businessId: Script-Commands_script-commands-overview
language: zh-CN
sort: 20
published: true
date: 2023-08-23T03:21:28.789Z
tags: 脚本
editor: markdown
dateCreated: 2023-04-11T01:55:45.825Z
---

**本页汇总 SimWorks Finite Difference Solutions 与 SimWorks Interconnect 的脚本函数。**

脚本是产品内置的编程语言，用来把建模、仿真和分析这一整套流程写成可重复执行的代码。

下面按功能分类浏览，也可查看完整的[字母序列表](alphabetical_list_zh.md)。
# 基本语法

基本语法包括变量与常量、数据导入导出、程序控制、基本操作、函数以及各类数学运算。各子类命令如下。

## [变量和常量](Basic_Syntax/Data_zh.md)

脚本变量的定义以及使用说明，包括数字，字符串，结构体，软件的数据集等的创建方式及相关操作指令。

<div class="cmd-index" data-cmd-index>

[`addattribute`](Basic_Syntax/Data_zh.md#addattribute) [`addparameter`](Basic_Syntax/Data_zh.md#addparameter) [`cell`](Basic_Syntax/Data_zh.md#cell) [`characters`](Basic_Syntax/Data_zh.md#characters) [`constants`](Basic_Syntax/Data_zh.md#constants) [`getglobalvariable`](Basic_Syntax/Data_zh.md#getglobalvariable) [`global`](Basic_Syntax/Data_zh.md#global) [`local`](Basic_Syntax/Data_zh.md#local) [`matrix`](Basic_Syntax/Data_zh.md#matrix) [`matrixdataset`](Basic_Syntax/Data_zh.md#matrixdataset) [`members`](Basic_Syntax/Data_zh.md#members) [`num2str`](Basic_Syntax/Data_zh.md#num2str) [`number`](Basic_Syntax/Data_zh.md#number) [`rectilineardataset`](Basic_Syntax/Data_zh.md#rectilineardataset) [`rmfield`](Basic_Syntax/Data_zh.md#rmfield) [`setparameterunit`](Basic_Syntax/Data_zh.md#setparameterunit) [`str2num`](Basic_Syntax/Data_zh.md#str2num) [`string`](Basic_Syntax/Data_zh.md#string) [`struct`](Basic_Syntax/Data_zh.md#struct) [`unstructureddataset`](Basic_Syntax/Data_zh.md#unstructureddataset)

</div>

## [数据的导入和导出](Basic_Syntax/initialization_and_save_zh.md)

脚本初始化，数据的保存、导入和导出。

<div class="cmd-index" data-cmd-index>

[`clc`](Basic_Syntax/initialization_and_save_zh.md#clc) [`clear`](Basic_Syntax/initialization_and_save_zh.md#clear) [`clearall`](Basic_Syntax/initialization_and_save_zh.md#clearall) [`clearallglobalvariable`](Basic_Syntax/initialization_and_save_zh.md#clearallglobalvariable) [`clearglobalvariable`](Basic_Syntax/initialization_and_save_zh.md#clearglobalvariable) [`delete`](Basic_Syntax/initialization_and_save_zh.md#delete) [`deleteall`](Basic_Syntax/initialization_and_save_zh.md#deleteall) [`exportsweep`](Basic_Syntax/initialization_and_save_zh.md#exportsweep) [`fclose`](Basic_Syntax/initialization_and_save_zh.md#fclose) [`fopen`](Basic_Syntax/initialization_and_save_zh.md#fopen) [`format`](Basic_Syntax/initialization_and_save_zh.md#format) [`fprintf`](Basic_Syntax/initialization_and_save_zh.md#fprintf) [`fread`](Basic_Syntax/initialization_and_save_zh.md#fread) [`fwrite`](Basic_Syntax/initialization_and_save_zh.md#fwrite) [`load`](Basic_Syntax/initialization_and_save_zh.md#load) [`loadascii`](Basic_Syntax/initialization_and_save_zh.md#loadascii) [`loaddatafile`](Basic_Syntax/initialization_and_save_zh.md#loaddatafile) [`loadh5file`](Basic_Syntax/initialization_and_save_zh.md#loadh5file) [`loadmatlabmatfile`](Basic_Syntax/initialization_and_save_zh.md#loadmatlabmatfile) [`loadproject`](Basic_Syntax/initialization_and_save_zh.md#loadproject) [`newproject`](Basic_Syntax/initialization_and_save_zh.md#newproject) [`printf`](Basic_Syntax/initialization_and_save_zh.md#printf) [`readascii`](Basic_Syntax/initialization_and_save_zh.md#readascii) [`readb`](Basic_Syntax/initialization_and_save_zh.md#readb) [`readgraph`](Basic_Syntax/initialization_and_save_zh.md#readgraph) [`readm`](Basic_Syntax/initialization_and_save_zh.md#readm) [`save`](Basic_Syntax/initialization_and_save_zh.md#save) [`saveascii`](Basic_Syntax/initialization_and_save_zh.md#saveascii) [`savedatafile`](Basic_Syntax/initialization_and_save_zh.md#savedatafile) [`saveh5file`](Basic_Syntax/initialization_and_save_zh.md#saveh5file) [`savematlabmatfile`](Basic_Syntax/initialization_and_save_zh.md#savematlabmatfile) [`saveproject`](Basic_Syntax/initialization_and_save_zh.md#saveproject) [`sprintf`](Basic_Syntax/initialization_and_save_zh.md#sprintf) [`spwrite`](Basic_Syntax/initialization_and_save_zh.md#spwrite) [`write`](Basic_Syntax/initialization_and_save_zh.md#write) [`writeascii`](Basic_Syntax/initialization_and_save_zh.md#writeascii) [`writem`](Basic_Syntax/initialization_and_save_zh.md#writem)

</div>

## [程序控制流程](Basic_Syntax/program_control_flow_zh.md)

用于实现分支结构、循环结构等流程控制结构的函数。

<div class="cmd-index" data-cmd-index>

[`and`](Basic_Syntax/program_control_flow_zh.md#and) [`break`](Basic_Syntax/program_control_flow_zh.md#break) [`continue`](Basic_Syntax/program_control_flow_zh.md#continue) [`false`](Basic_Syntax/program_control_flow_zh.md#false) [`for`](Basic_Syntax/program_control_flow_zh.md#for) [`if`](Basic_Syntax/program_control_flow_zh.md#if) [`or`](Basic_Syntax/program_control_flow_zh.md#or) [`true`](Basic_Syntax/program_control_flow_zh.md#true) [`while`](Basic_Syntax/program_control_flow_zh.md#while)

</div>

## [基本操作](Basic_Syntax/basic_operations_zh.md)

各种与变量和文件相关的基本操作，例如查询变量类型、查询变量的成员、切换工作目录。

<div class="cmd-index" data-cmd-index>

[`almostequal`](Basic_Syntax/basic_operations_zh.md#almostequal) [`cd`](Basic_Syntax/basic_operations_zh.md#cd) [`changeworkpath`](Basic_Syntax/basic_operations_zh.md#changeworkpath) [`class`](Basic_Syntax/basic_operations_zh.md#class) [`diary`](Basic_Syntax/basic_operations_zh.md#diary) [`disp`](Basic_Syntax/basic_operations_zh.md#disp) [`entinfo`](Basic_Syntax/basic_operations_zh.md#entinfo) [`error`](Basic_Syntax/basic_operations_zh.md#error) [`eval`](Basic_Syntax/basic_operations_zh.md#eval) [`exist`](Basic_Syntax/basic_operations_zh.md#exist) [`find`](Basic_Syntax/basic_operations_zh.md#find) [`findnearest`](Basic_Syntax/basic_operations_zh.md#findnearest) [`findstr`](Basic_Syntax/basic_operations_zh.md#findstr) [`finite`](Basic_Syntax/basic_operations_zh.md#finite) [`fseek`](Basic_Syntax/basic_operations_zh.md#fseek) [`getenv`](Basic_Syntax/basic_operations_zh.md#getenv) [`getline`](Basic_Syntax/basic_operations_zh.md#getline) [`isempty`](Basic_Syntax/basic_operations_zh.md#isempty) [`isfield`](Basic_Syntax/basic_operations_zh.md#isfield) [`isinf`](Basic_Syntax/basic_operations_zh.md#isinf) [`isnan`](Basic_Syntax/basic_operations_zh.md#isnan) [`isreal`](Basic_Syntax/basic_operations_zh.md#isreal) [`issymm`](Basic_Syntax/basic_operations_zh.md#issymm) [`members`](Basic_Syntax/basic_operations_zh.md#members) [`putenv`](Basic_Syntax/basic_operations_zh.md#putenv) [`rmfield`](Basic_Syntax/basic_operations_zh.md#rmfield) [`setstr`](Basic_Syntax/basic_operations_zh.md#setstr) [`show`](Basic_Syntax/basic_operations_zh.md#show) [`strsplt`](Basic_Syntax/basic_operations_zh.md#strsplt) [`strtod`](Basic_Syntax/basic_operations_zh.md#strtod) [`strtol`](Basic_Syntax/basic_operations_zh.md#strtol) [`system`](Basic_Syntax/basic_operations_zh.md#system) [`tic`](Basic_Syntax/basic_operations_zh.md#tic) [`tmpnam`](Basic_Syntax/basic_operations_zh.md#tmpnam) [`toc`](Basic_Syntax/basic_operations_zh.md#toc) [`type`](Basic_Syntax/basic_operations_zh.md#type) [`what`](Basic_Syntax/basic_operations_zh.md#what) [`who`](Basic_Syntax/basic_operations_zh.md#who) [`whos`](Basic_Syntax/basic_operations_zh.md#whos)

</div>

## [函数](Basic_Syntax/Functions_zh.md)

自定义函数的使用和说明，同时还介绍了与远场分析和色度学分析相关的函数。

<div class="cmd-index" data-cmd-index>

[`bestoverlap`](Basic_Syntax/Functions_zh.md#bestoverlap) [`chromaspacexy`](Basic_Syntax/Functions_zh.md#chromaspacexy) [`chromatch`](Basic_Syntax/Functions_zh.md#chromatch) [`chromatchfun`](Basic_Syntax/Functions_zh.md#chromatchfun) [`chromatchuv`](Basic_Syntax/Functions_zh.md#chromatchuv) [`chromatchxy`](Basic_Syntax/Functions_zh.md#chromatchxy) [`chromaticity`](Basic_Syntax/Functions_zh.md#chromaticity) [`clearfunctions`](Basic_Syntax/Functions_zh.md#clearfunctions) [`farfield2dintegrate`](Basic_Syntax/Functions_zh.md#farfield2dintegrate) [`farfieldas`](Basic_Syntax/Functions_zh.md#farfieldas) [`farfieldeql`](Basic_Syntax/Functions_zh.md#farfieldeql) [`farfieldeql2d`](Basic_Syntax/Functions_zh.md#farfieldeql2d) [`farfieldeqlprepareneardata`](Basic_Syntax/Functions_zh.md#farfieldeqlprepareneardata) [`farfieldpolar`](Basic_Syntax/Functions_zh.md#farfieldpolar) [`focusingfield`](Basic_Syntax/Functions_zh.md#focusingfield) [`grating`](Basic_Syntax/Functions_zh.md#grating) [`gratingorder`](Basic_Syntax/Functions_zh.md#gratingorder) [`gratingordercount`](Basic_Syntax/Functions_zh.md#gratingordercount) [`gratingperiod`](Basic_Syntax/Functions_zh.md#gratingperiod) [`gratingpolar`](Basic_Syntax/Functions_zh.md#gratingpolar) [`gratingu`](Basic_Syntax/Functions_zh.md#gratingu) [`gratingvector`](Basic_Syntax/Functions_zh.md#gratingvector) [`lightsource`](Basic_Syntax/Functions_zh.md#lightsource) [`nargin`](Basic_Syntax/Functions_zh.md#nargin) [`nargout`](Basic_Syntax/Functions_zh.md#nargout) [`overlap`](Basic_Syntax/Functions_zh.md#overlap) [`peaks`](Basic_Syntax/Functions_zh.md#peaks) [`stackdipole`](Basic_Syntax/Functions_zh.md#stackdipole) [`stackfield`](Basic_Syntax/Functions_zh.md#stackfield) [`stackpurcell`](Basic_Syntax/Functions_zh.md#stackpurcell) [`stackrt`](Basic_Syntax/Functions_zh.md#stackrt) [`topoparamstogradient`](Basic_Syntax/Functions_zh.md#topoparamstogradient) [`topoparamstoindex`](Basic_Syntax/Functions_zh.md#topoparamstoindex) [`topoparamstominfeaturegradient`](Basic_Syntax/Functions_zh.md#topoparamstominfeaturegradient) [`topoparamstominfeaturesizeindicator`](Basic_Syntax/Functions_zh.md#topoparamstominfeaturesizeindicator)

</div>

## [基础数学](Basic_Syntax/Basic_maths_zh.md)

三角函数、对数函数、指数函数、幂函数等各类基本初等函数以及求绝对值、求实、虚部等基础的数学操作。

<div class="cmd-index" data-cmd-index>

[`abs`](Basic_Syntax/Basic_maths_zh.md#abs) [`acos`](Basic_Syntax/Basic_maths_zh.md#acos) [`acosd`](Basic_Syntax/Basic_maths_zh.md#acosd) [`all`](Basic_Syntax/Basic_maths_zh.md#all) [`angle`](Basic_Syntax/Basic_maths_zh.md#angle) [`any`](Basic_Syntax/Basic_maths_zh.md#any) [`asin`](Basic_Syntax/Basic_maths_zh.md#asin) [`asind`](Basic_Syntax/Basic_maths_zh.md#asind) [`atan`](Basic_Syntax/Basic_maths_zh.md#atan) [`atan2`](Basic_Syntax/Basic_maths_zh.md#atan2) [`atan2d`](Basic_Syntax/Basic_maths_zh.md#atan2d) [`atand`](Basic_Syntax/Basic_maths_zh.md#atand) [`cart2cyl`](Basic_Syntax/Basic_maths_zh.md#cart2cyl) [`cart2sph`](Basic_Syntax/Basic_maths_zh.md#cart2sph) [`ceil`](Basic_Syntax/Basic_maths_zh.md#ceil) [`compan`](Basic_Syntax/Basic_maths_zh.md#compan) [`complement`](Basic_Syntax/Basic_maths_zh.md#complement) [`conj`](Basic_Syntax/Basic_maths_zh.md#conj) [`cos`](Basic_Syntax/Basic_maths_zh.md#cos) [`cosd`](Basic_Syntax/Basic_maths_zh.md#cosd) [`cross`](Basic_Syntax/Basic_maths_zh.md#cross) [`cumprod`](Basic_Syntax/Basic_maths_zh.md#cumprod) [`cumsum`](Basic_Syntax/Basic_maths_zh.md#cumsum) [`cyl2sph`](Basic_Syntax/Basic_maths_zh.md#cyl2sph) [`dot`](Basic_Syntax/Basic_maths_zh.md#dot) [`exp`](Basic_Syntax/Basic_maths_zh.md#exp) [`eye`](Basic_Syntax/Basic_maths_zh.md#eye) [`findpeaks`](Basic_Syntax/Basic_maths_zh.md#findpeaks) [`fix`](Basic_Syntax/Basic_maths_zh.md#fix) [`flip`](Basic_Syntax/Basic_maths_zh.md#flip) [`floor`](Basic_Syntax/Basic_maths_zh.md#floor) [`frexp`](Basic_Syntax/Basic_maths_zh.md#frexp) [`imag`](Basic_Syntax/Basic_maths_zh.md#imag) [`indexbyxy`](Basic_Syntax/Basic_maths_zh.md#indexbyxy) [`inf`](Basic_Syntax/Basic_maths_zh.md#inf) [`int`](Basic_Syntax/Basic_maths_zh.md#int) [`intersection`](Basic_Syntax/Basic_maths_zh.md#intersection) [`iscolumn`](Basic_Syntax/Basic_maths_zh.md#iscolumn) [`isrow`](Basic_Syntax/Basic_maths_zh.md#isrow) [`ldexp`](Basic_Syntax/Basic_maths_zh.md#ldexp) [`length`](Basic_Syntax/Basic_maths_zh.md#length) [`linspace`](Basic_Syntax/Basic_maths_zh.md#linspace) [`log`](Basic_Syntax/Basic_maths_zh.md#log) [`log10`](Basic_Syntax/Basic_maths_zh.md#log10) [`logspace`](Basic_Syntax/Basic_maths_zh.md#logspace) [`max`](Basic_Syntax/Basic_maths_zh.md#max) [`maxi`](Basic_Syntax/Basic_maths_zh.md#maxi) [`meshgrid`](Basic_Syntax/Basic_maths_zh.md#meshgrid) [`min`](Basic_Syntax/Basic_maths_zh.md#min) [`mini`](Basic_Syntax/Basic_maths_zh.md#mini) [`mod`](Basic_Syntax/Basic_maths_zh.md#mod) [`nan`](Basic_Syntax/Basic_maths_zh.md#nan) [`ndgrid`](Basic_Syntax/Basic_maths_zh.md#ndgrid) [`ones`](Basic_Syntax/Basic_maths_zh.md#ones) [`pow`](Basic_Syntax/Basic_maths_zh.md#pow) [`prod`](Basic_Syntax/Basic_maths_zh.md#prod) [`rand`](Basic_Syntax/Basic_maths_zh.md#rand) [`real`](Basic_Syntax/Basic_maths_zh.md#real) [`rem`](Basic_Syntax/Basic_maths_zh.md#rem) [`reshape`](Basic_Syntax/Basic_maths_zh.md#reshape) [`rot90`](Basic_Syntax/Basic_maths_zh.md#rot90) [`round`](Basic_Syntax/Basic_maths_zh.md#round) [`sign`](Basic_Syntax/Basic_maths_zh.md#sign) [`sin`](Basic_Syntax/Basic_maths_zh.md#sin) [`sind`](Basic_Syntax/Basic_maths_zh.md#sind) [`size`](Basic_Syntax/Basic_maths_zh.md#size) [`sizeof`](Basic_Syntax/Basic_maths_zh.md#sizeof) [`sort`](Basic_Syntax/Basic_maths_zh.md#sort) [`sort2`](Basic_Syntax/Basic_maths_zh.md#sort2) [`sph2cart`](Basic_Syntax/Basic_maths_zh.md#sph2cart) [`sqrt`](Basic_Syntax/Basic_maths_zh.md#sqrt) [`squeeze`](Basic_Syntax/Basic_maths_zh.md#squeeze) [`srand`](Basic_Syntax/Basic_maths_zh.md#srand) [`sum`](Basic_Syntax/Basic_maths_zh.md#sum) [`tan`](Basic_Syntax/Basic_maths_zh.md#tan) [`tand`](Basic_Syntax/Basic_maths_zh.md#tand) [`union`](Basic_Syntax/Basic_maths_zh.md#union) [`zeros`](Basic_Syntax/Basic_maths_zh.md#zeros)

</div>

## [高等数学](Basic_Syntax/Advanced_math_zh.md)

用于微积分计算、傅里叶分析和插值等高等数学运算的函数。

<div class="cmd-index" data-cmd-index>

[`czt`](Basic_Syntax/Advanced_math_zh.md#czt) [`czt1d`](Basic_Syntax/Advanced_math_zh.md#czt1d) [`dft`](Basic_Syntax/Advanced_math_zh.md#dft) [`diff`](Basic_Syntax/Advanced_math_zh.md#diff) [`fft`](Basic_Syntax/Advanced_math_zh.md#fft) [`fft2`](Basic_Syntax/Advanced_math_zh.md#fft2) [`fftshift`](Basic_Syntax/Advanced_math_zh.md#fftshift) [`fftw`](Basic_Syntax/Advanced_math_zh.md#fftw) [`filter`](Basic_Syntax/Advanced_math_zh.md#filter) [`ifft`](Basic_Syntax/Advanced_math_zh.md#ifft) [`ifft2`](Basic_Syntax/Advanced_math_zh.md#ifft2) [`integrate`](Basic_Syntax/Advanced_math_zh.md#integrate) [`interp`](Basic_Syntax/Advanced_math_zh.md#interp) [`pchip`](Basic_Syntax/Advanced_math_zh.md#pchip)

</div>

## [矩阵运算](Basic_Syntax/Matrix_functions_zh.md)

基本的矩阵操作和与求解矩阵方程相关的函数。

<div class="cmd-index" data-cmd-index>

[`backsub`](Basic_Syntax/Matrix_functions_zh.md#backsub) [`balance`](Basic_Syntax/Matrix_functions_zh.md#balance) [`chol`](Basic_Syntax/Matrix_functions_zh.md#chol) [`det`](Basic_Syntax/Matrix_functions_zh.md#det) [`diag`](Basic_Syntax/Matrix_functions_zh.md#diag) [`eig`](Basic_Syntax/Matrix_functions_zh.md#eig) [`factor`](Basic_Syntax/Matrix_functions_zh.md#factor) [`full`](Basic_Syntax/Matrix_functions_zh.md#full) [`hess`](Basic_Syntax/Matrix_functions_zh.md#hess) [`inv`](Basic_Syntax/Matrix_functions_zh.md#inv) [`lu`](Basic_Syntax/Matrix_functions_zh.md#lu) [`lyap`](Basic_Syntax/Matrix_functions_zh.md#lyap) [`mnorm`](Basic_Syntax/Matrix_functions_zh.md#mnorm) [`norm`](Basic_Syntax/Matrix_functions_zh.md#norm) [`ode`](Basic_Syntax/Matrix_functions_zh.md#ode) [`permute`](Basic_Syntax/Matrix_functions_zh.md#permute) [`pinv`](Basic_Syntax/Matrix_functions_zh.md#pinv) [`poly`](Basic_Syntax/Matrix_functions_zh.md#poly) [`qr`](Basic_Syntax/Matrix_functions_zh.md#qr) [`rank`](Basic_Syntax/Matrix_functions_zh.md#rank) [`rcond`](Basic_Syntax/Matrix_functions_zh.md#rcond) [`schur`](Basic_Syntax/Matrix_functions_zh.md#schur) [`solve`](Basic_Syntax/Matrix_functions_zh.md#solve) [`sparse`](Basic_Syntax/Matrix_functions_zh.md#sparse) [`spconvert`](Basic_Syntax/Matrix_functions_zh.md#spconvert) [`svd`](Basic_Syntax/Matrix_functions_zh.md#svd) [`sylv`](Basic_Syntax/Matrix_functions_zh.md#sylv) [`symm`](Basic_Syntax/Matrix_functions_zh.md#symm) [`trace`](Basic_Syntax/Matrix_functions_zh.md#trace) [`tril`](Basic_Syntax/Matrix_functions_zh.md#tril) [`triu`](Basic_Syntax/Matrix_functions_zh.md#triu) [`vpnorm`](Basic_Syntax/Matrix_functions_zh.md#vpnorm)

</div>

# [数据获取](data_getting_zh.md)

函数包括查询对象属性与结果数据、判断是否含有指定数据，以及从光源、监视器或分析组获取结果。

<div class="cmd-index" data-cmd-index>

[`get`](data_getting_zh.md#get) [`getattribute`](data_getting_zh.md#getattribute) [`getcommands`](data_getting_zh.md#getcommands) [`getdata`](data_getting_zh.md#getdata) [`getdataset`](data_getting_zh.md#getdataset) [`getdipolepower`](data_getting_zh.md#getdipolepower) [`getelectric`](data_getting_zh.md#getelectric) [`getemeanalysis`](data_getting_zh.md#getemeanalysis) [`getemesweep`](data_getting_zh.md#getemesweep) [`getmagnetic`](data_getting_zh.md#getmagnetic) [`getnamed`](data_getting_zh.md#getnamed) [`getnumber`](data_getting_zh.md#getnumber) [`getparameter`](data_getting_zh.md#getparameter) [`getparentdata`](data_getting_zh.md#getparentdata) [`getports`](data_getting_zh.md#getports) [`getprogrampath`](data_getting_zh.md#getprogrampath) [`getrawdata`](data_getting_zh.md#getrawdata) [`getresult`](data_getting_zh.md#getresult) [`getresultdata`](data_getting_zh.md#getresultdata) [`getsolverdata`](data_getting_zh.md#getsolverdata) [`getsourceintensity`](data_getting_zh.md#getsourceintensity) [`getsourcelist`](data_getting_zh.md#getsourcelist) [`getsourcenorm`](data_getting_zh.md#getsourcenorm) [`getsourcepower`](data_getting_zh.md#getsourcepower) [`getsweepoptdata`](data_getting_zh.md#getsweepoptdata) [`getunits`](data_getting_zh.md#getunits) [`getworkpath`](data_getting_zh.md#getworkpath) [`havedata`](data_getting_zh.md#havedata) [`havesweepoptdata`](data_getting_zh.md#havesweepoptdata) [`ishomogeneity`](data_getting_zh.md#ishomogeneity) [`selectparent`](data_getting_zh.md#selectparent) [`setemeanalysis`](data_getting_zh.md#setemeanalysis)

</div>

# [对象属性列表](object-properties-list_zh.md)

汇总 `get` 返回、`set` 可写的全部属性：按对象类型与 INTERCONNECT 元件逐个列出，并区分求解器维度、元件选项不同时产生的变体。

<div class="cmd-index" data-cmd-index>

[`Structures`](object-properties-list_zh.md#structures) [`Groups`](object-properties-list_zh.md#groups) [`Solvers and mesh`](object-properties-list_zh.md#solvers-and-mesh) [`Sources`](object-properties-list_zh.md#sources) [`Ports`](object-properties-list_zh.md#ports) [`Monitors`](object-properties-list_zh.md#monitors) [`Doping objects`](object-properties-list_zh.md#doping-objects) [`Interconnect elements`](object-properties-list_zh.md#interconnect-elements)

</div>

# [对象设置](object_setting_zh.md)

函数用以添加对象、设置对象、操作对象以及材料的添加和设置。

<div class="cmd-index" data-cmd-index>

[`add2dpolygon`](object_setting_zh.md#add2dpolygon) [`add2drect`](object_setting_zh.md#add2drect) [`addanalysisgroup`](object_setting_zh.md#addanalysisgroup) [`addarcwaveguide`](object_setting_zh.md#addarcwaveguide) [`addassemblygroup`](object_setting_zh.md#addassemblygroup) [`addcircle`](object_setting_zh.md#addcircle) [`addcirclering`](object_setting_zh.md#addcirclering) [`addcone`](object_setting_zh.md#addcone) [`adddipole`](object_setting_zh.md#adddipole) [`addelement`](object_setting_zh.md#addelement) [`addellipse`](object_setting_zh.md#addellipse) [`addellipsering`](object_setting_zh.md#addellipsering) [`addemeindex`](object_setting_zh.md#addemeindex) [`addemeport`](object_setting_zh.md#addemeport) [`addemeprofile`](object_setting_zh.md#addemeprofile) [`addequation`](object_setting_zh.md#addequation) [`addfieldmonitor`](object_setting_zh.md#addfieldmonitor) [`addgaussiansource`](object_setting_zh.md#addgaussiansource) [`addgroup`](object_setting_zh.md#addgroup) [`addimportgeneration`](object_setting_zh.md#addimportgeneration) [`addimportnk`](object_setting_zh.md#addimportnk) [`addimportsource`](object_setting_zh.md#addimportsource) [`addindexmonitor`](object_setting_zh.md#addindexmonitor) [`addlineartaper`](object_setting_zh.md#addlineartaper) [`addlinearwaveguide`](object_setting_zh.md#addlinearwaveguide) [`addmaterial`](object_setting_zh.md#addmaterial) [`addmodeport`](object_setting_zh.md#addmodeport) [`addmodesource`](object_setting_zh.md#addmodesource) [`addmonitor2dataset`](object_setting_zh.md#addmonitor2dataset) [`addobject`](object_setting_zh.md#addobject) [`addparametervariable`](object_setting_zh.md#addparametervariable) [`addphotoniccrystal`](object_setting_zh.md#addphotoniccrystal) [`addplanarsolid`](object_setting_zh.md#addplanarsolid) [`addplane`](object_setting_zh.md#addplane) [`addpoly`](object_setting_zh.md#addpoly) [`addportgroup`](object_setting_zh.md#addportgroup) [`addpowermonitor`](object_setting_zh.md#addpowermonitor) [`addpyramid`](object_setting_zh.md#addpyramid) [`addrect`](object_setting_zh.md#addrect) [`addresultvariable`](object_setting_zh.md#addresultvariable) [`addsector`](object_setting_zh.md#addsector) [`addsetupvariable`](object_setting_zh.md#addsetupvariable) [`addsidewallarc`](object_setting_zh.md#addsidewallarc) [`addsidewallbezier`](object_setting_zh.md#addsidewallbezier) [`addsidewalllinear`](object_setting_zh.md#addsidewalllinear) [`addsphere`](object_setting_zh.md#addsphere) [`addstructuregroup`](object_setting_zh.md#addstructuregroup) [`addsweep`](object_setting_zh.md#addsweep) [`addsweepparameter`](object_setting_zh.md#addsweepparameter) [`addsweepresult`](object_setting_zh.md#addsweepresult) [`addtfsf`](object_setting_zh.md#addtfsf) [`addtimemonitor`](object_setting_zh.md#addtimemonitor) [`addtogroup`](object_setting_zh.md#addtogroup) [`addtriangle`](object_setting_zh.md#addtriangle) [`addvertex`](object_setting_zh.md#addvertex) [`autoarrange`](object_setting_zh.md#autoarrange) [`connect`](object_setting_zh.md#connect) [`copy`](object_setting_zh.md#copy) [`createcompound`](object_setting_zh.md#createcompound) [`deletesweep`](object_setting_zh.md#deletesweep) [`delvertex`](object_setting_zh.md#delvertex) [`disable`](object_setting_zh.md#disable) [`disconnect`](object_setting_zh.md#disconnect) [`enable`](object_setting_zh.md#enable) [`flipelement`](object_setting_zh.md#flipelement) [`getmaterial`](object_setting_zh.md#getmaterial) [`getmaterialmodel`](object_setting_zh.md#getmaterialmodel) [`getsweep`](object_setting_zh.md#getsweep) [`importnk`](object_setting_zh.md#importnk) [`importnk2`](object_setting_zh.md#importnk2) [`insertsweep`](object_setting_zh.md#insertsweep) [`loadfullportmodes`](object_setting_zh.md#loadfullportmodes) [`pin`](object_setting_zh.md#pin) [`removeallportmodes`](object_setting_zh.md#removeallportmodes) [`removefromgroup`](object_setting_zh.md#removefromgroup) [`removesweepparameter`](object_setting_zh.md#removesweepparameter) [`removesweepresult`](object_setting_zh.md#removesweepresult) [`rotateelement`](object_setting_zh.md#rotateelement) [`select`](object_setting_zh.md#select) [`selectall`](object_setting_zh.md#selectall) [`selectpartial`](object_setting_zh.md#selectpartial) [`set`](object_setting_zh.md#set) [`setexpression`](object_setting_zh.md#setexpression) [`setmaterial`](object_setting_zh.md#setmaterial) [`setnamed`](object_setting_zh.md#setnamed) [`setposition`](object_setting_zh.md#setposition) [`setsourcesignal`](object_setting_zh.md#setsourcesignal) [`setsweep`](object_setting_zh.md#setsweep) [`shiftselect`](object_setting_zh.md#shiftselect) [`shiftselectpartial`](object_setting_zh.md#shiftselectpartial) [`switchtobackview`](object_setting_zh.md#switchtobackview) [`switchtobottomview`](object_setting_zh.md#switchtobottomview) [`switchtofrontview`](object_setting_zh.md#switchtofrontview) [`switchtoleftview`](object_setting_zh.md#switchtoleftview) [`switchtorightview`](object_setting_zh.md#switchtorightview) [`switchtotopview`](object_setting_zh.md#switchtotopview) [`switchtoXYview`](object_setting_zh.md#switchtoxyview) [`switchtoZXview`](object_setting_zh.md#switchtozxview) [`switchtoZYview`](object_setting_zh.md#switchtozyview) [`unpin`](object_setting_zh.md#unpin) [`unselectall`](object_setting_zh.md#unselectall) [`updateindexmonitor`](object_setting_zh.md#updateindexmonitor)

</div>

# [仿真](simulation_zh.md)

函数主要用以设置工程仿真相关的参数和控制工程的运行。

<div class="cmd-index" data-cmd-index>

[`addeme`](simulation_zh.md#addeme) [`addfdcharge`](simulation_zh.md#addfdcharge) [`addfde`](simulation_zh.md#addfde) [`addfdfd`](simulation_zh.md#addfdfd) [`addfdtd`](simulation_zh.md#addfdtd) [`addjob`](simulation_zh.md#addjob) [`addmesh`](simulation_zh.md#addmesh) [`addrcwa`](simulation_zh.md#addrcwa) [`clearjobs`](simulation_zh.md#clearjobs) [`emepropagate`](simulation_zh.md#emepropagate) [`emesweep`](simulation_zh.md#emesweep) [`getresourceinfo`](simulation_zh.md#getresourceinfo) [`listjobs`](simulation_zh.md#listjobs) [`run`](simulation_zh.md#run) [`runanalysis`](simulation_zh.md#runanalysis) [`runjobs`](simulation_zh.md#runjobs) [`runsetup`](simulation_zh.md#runsetup) [`runsweep`](simulation_zh.md#runsweep) [`solvemode`](simulation_zh.md#solvemode) [`switchtodesign`](simulation_zh.md#switchtodesign) [`switchtorun`](simulation_zh.md#switchtorun)

</div>

# [数据可视化](visualizing_data_zh.md)

脚本命令包括不同类型的绘图函数，以及可视化窗口与绘图结果的修饰命令。

<div class="cmd-index" data-cmd-index>

[`add2visualizer`](visualizing_data_zh.md#add2visualizer) [`close`](visualizing_data_zh.md#close) [`closeall`](visualizing_data_zh.md#closeall) [`figure`](visualizing_data_zh.md#figure) [`holdoff`](visualizing_data_zh.md#holdoff) [`holdon`](visualizing_data_zh.md#holdon) [`image`](visualizing_data_zh.md#image) [`legend`](visualizing_data_zh.md#legend) [`mesh`](visualizing_data_zh.md#mesh) [`plot`](visualizing_data_zh.md#plot) [`plotyy`](visualizing_data_zh.md#plotyy) [`polar`](visualizing_data_zh.md#polar) [`rlim`](visualizing_data_zh.md#rlim) [`smithchart`](visualizing_data_zh.md#smithchart) [`subplot`](visualizing_data_zh.md#subplot) [`surf`](visualizing_data_zh.md#surf) [`surfsph`](visualizing_data_zh.md#surfsph) [`thetalim`](visualizing_data_zh.md#thetalim) [`title`](visualizing_data_zh.md#title) [`vectorplot`](visualizing_data_zh.md#vectorplot) [`visualize`](visualizing_data_zh.md#visualize) [`xlabel`](visualizing_data_zh.md#xlabel) [`xlim`](visualizing_data_zh.md#xlim) [`y2lim`](visualizing_data_zh.md#y2lim) [`ylabel`](visualizing_data_zh.md#ylabel) [`ylabel2`](visualizing_data_zh.md#ylabel2) [`ylim`](visualizing_data_zh.md#ylim) [`zlabel`](visualizing_data_zh.md#zlabel)

</div>

# [杂项](miscellaneous_zh.md)

包括工作区内的各种操作：在脚本工作区中，用户可以借助 GUI 对现有变量执行诸如打印、绘制等基本操作。

<div class="cmd-index" data-cmd-index>

[`print`](miscellaneous_zh.md#print)

</div>
