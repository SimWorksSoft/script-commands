---
title: 脚本命令概述
description: 汇总 SimWorks Finite Difference Solutions 与 SimWorks Interconnect 的脚本命令，可按功能分类或字母序查找。
keywords: 脚本命令,SimWorks Finite Difference Solutions,SimWorks Interconnect,脚本函数库,分类速查
businessId: Script-Commands_script-commands-overview
language: zh-CN
sort:
published: true
date: 2023-08-23T03:21:28.789Z
tags: 脚本
editor: markdown
dateCreated: 2023-04-11T01:55:45.825Z
---

# 脚本命令概述

**本页汇总 SimWorks Finite Difference Solutions 与 SimWorks Interconnect 的脚本函数。**

脚本是产品内置的编程语言，用来把建模、仿真和分析这一整套流程写成可重复执行的代码。

下面按功能分类浏览，也可查看完整的[字母序列表](alphabetical-list-zh.md)。
## 基本语法

基本语法包括变量与常量、数据导入导出、程序控制、基本操作、函数以及各类数学运算。各子类命令如下。

### [变量和常量](Basic_Syntax/script-variables/script-variables-overview-zh.md)

脚本变量的定义以及使用说明，包括数字，字符串，结构体，软件的数据集等的创建方式及相关操作指令。

<div class="cmd-index" data-cmd-index>

[`addattribute`](Basic_Syntax/script-variables/addattribute-zh.md) [`addparameter`](Basic_Syntax/script-variables/addparameter-zh.md) [`cell`](Basic_Syntax/script-variables/cell-zh.md) [`characters`](Basic_Syntax/script-variables/characters-zh.md) [`constants`](Basic_Syntax/script-variables/constants-zh.md) [`getglobalvariable`](Basic_Syntax/script-variables/getglobalvariable-zh.md) [`global`](Basic_Syntax/script-variables/global-zh.md) [`local`](Basic_Syntax/script-variables/local-zh.md) [`matrix`](Basic_Syntax/script-variables/matrix-zh.md) [`matrixdataset`](Basic_Syntax/script-variables/matrixdataset-zh.md) [`members`](Basic_Syntax/script-variables/members-zh.md) [`num2str`](Basic_Syntax/script-variables/num2str-zh.md) [`number`](Basic_Syntax/script-variables/number-zh.md) [`rectilineardataset`](Basic_Syntax/script-variables/rectilineardataset-zh.md) [`rmfield`](Basic_Syntax/script-variables/rmfield-zh.md) [`setparameterunit`](Basic_Syntax/script-variables/setparameterunit-zh.md) [`str2num`](Basic_Syntax/script-variables/str2num-zh.md) [`string`](Basic_Syntax/script-variables/string-zh.md) [`struct`](Basic_Syntax/script-variables/struct-zh.md) [`unstructureddataset`](Basic_Syntax/script-variables/unstructureddataset-zh.md)

</div>

### [数据的导入和导出](Basic_Syntax/data-input-and-output/data-input-and-output-overview-zh.md)

脚本初始化，数据的保存、导入和导出。

<div class="cmd-index" data-cmd-index>

[`clc`](Basic_Syntax/data-input-and-output/clc-zh.md) [`clear`](Basic_Syntax/data-input-and-output/clear-zh.md) [`clearall`](Basic_Syntax/data-input-and-output/clearall-zh.md) [`clearallglobalvariable`](Basic_Syntax/data-input-and-output/clearallglobalvariable-zh.md) [`clearglobalvariable`](Basic_Syntax/data-input-and-output/clearglobalvariable-zh.md) [`delete`](Basic_Syntax/data-input-and-output/delete-zh.md) [`deleteall`](Basic_Syntax/data-input-and-output/deleteall-zh.md) [`exportsweep`](Basic_Syntax/data-input-and-output/exportsweep-zh.md) [`fclose`](Basic_Syntax/data-input-and-output/fclose-zh.md) [`fopen`](Basic_Syntax/data-input-and-output/fopen-zh.md) [`format`](Basic_Syntax/data-input-and-output/format-zh.md) [`fprintf`](Basic_Syntax/data-input-and-output/fprintf-zh.md) [`fread`](Basic_Syntax/data-input-and-output/fread-zh.md) [`fwrite`](Basic_Syntax/data-input-and-output/fwrite-zh.md) [`load`](Basic_Syntax/data-input-and-output/load-zh.md) [`loadascii`](Basic_Syntax/data-input-and-output/loadascii-zh.md) [`loaddatafile`](Basic_Syntax/data-input-and-output/loaddatafile-zh.md) [`loadh5file`](Basic_Syntax/data-input-and-output/loadh5file-zh.md) [`loadmatlabmatfile`](Basic_Syntax/data-input-and-output/loadmatlabmatfile-zh.md) [`loadproject`](Basic_Syntax/data-input-and-output/loadproject-zh.md) [`newproject`](Basic_Syntax/data-input-and-output/newproject-zh.md) [`printf`](Basic_Syntax/data-input-and-output/printf-zh.md) [`readascii`](Basic_Syntax/data-input-and-output/readascii-zh.md) [`readb`](Basic_Syntax/data-input-and-output/readb-zh.md) [`readgraph`](Basic_Syntax/data-input-and-output/readgraph-zh.md) [`readm`](Basic_Syntax/data-input-and-output/readm-zh.md) [`save`](Basic_Syntax/data-input-and-output/save-zh.md) [`saveascii`](Basic_Syntax/data-input-and-output/saveascii-zh.md) [`savedatafile`](Basic_Syntax/data-input-and-output/savedatafile-zh.md) [`saveh5file`](Basic_Syntax/data-input-and-output/saveh5file-zh.md) [`savematlabmatfile`](Basic_Syntax/data-input-and-output/savematlabmatfile-zh.md) [`saveproject`](Basic_Syntax/data-input-and-output/saveproject-zh.md) [`sprintf`](Basic_Syntax/data-input-and-output/sprintf-zh.md) [`spwrite`](Basic_Syntax/data-input-and-output/spwrite-zh.md) [`write`](Basic_Syntax/data-input-and-output/write-zh.md) [`writeascii`](Basic_Syntax/data-input-and-output/writeascii-zh.md) [`writem`](Basic_Syntax/data-input-and-output/writem-zh.md)

</div>

### [程序控制流程](Basic_Syntax/program-control-flow/program-control-flow-overview-zh.md)

用于实现分支结构、循环结构等流程控制结构的函数。

<div class="cmd-index" data-cmd-index>

[`and`](Basic_Syntax/program-control-flow/and-zh.md) [`break`](Basic_Syntax/program-control-flow/break-zh.md) [`continue`](Basic_Syntax/program-control-flow/continue-zh.md) [`false`](Basic_Syntax/program-control-flow/false-zh.md) [`for`](Basic_Syntax/program-control-flow/for-zh.md) [`if`](Basic_Syntax/program-control-flow/if-zh.md) [`or`](Basic_Syntax/program-control-flow/or-zh.md) [`true`](Basic_Syntax/program-control-flow/true-zh.md) [`while`](Basic_Syntax/program-control-flow/while-zh.md)

</div>

### [基本操作](Basic_Syntax/basic-operations/basic-operations-overview-zh.md)

各种与变量和文件相关的基本操作，例如查询变量类型、查询变量的成员、切换工作目录。

<div class="cmd-index" data-cmd-index>

[`almostequal`](Basic_Syntax/basic-operations/almostequal-zh.md) [`cd`](Basic_Syntax/basic-operations/cd-zh.md) [`changeworkpath`](Basic_Syntax/basic-operations/changeworkpath-zh.md) [`class`](Basic_Syntax/basic-operations/class-zh.md) [`diary`](Basic_Syntax/basic-operations/diary-zh.md) [`disp`](Basic_Syntax/basic-operations/disp-zh.md) [`entinfo`](Basic_Syntax/basic-operations/entinfo-zh.md) [`error`](Basic_Syntax/basic-operations/error-zh.md) [`eval`](Basic_Syntax/basic-operations/eval-zh.md) [`exist`](Basic_Syntax/basic-operations/exist-zh.md) [`find`](Basic_Syntax/basic-operations/find-zh.md) [`findnearest`](Basic_Syntax/basic-operations/findnearest-zh.md) [`findstr`](Basic_Syntax/basic-operations/findstr-zh.md) [`finite`](Basic_Syntax/basic-operations/finite-zh.md) [`fseek`](Basic_Syntax/basic-operations/fseek-zh.md) [`getenv`](Basic_Syntax/basic-operations/getenv-zh.md) [`getline`](Basic_Syntax/basic-operations/getline-zh.md) [`isempty`](Basic_Syntax/basic-operations/isempty-zh.md) [`isfield`](Basic_Syntax/basic-operations/isfield-zh.md) [`isinf`](Basic_Syntax/basic-operations/isinf-zh.md) [`isnan`](Basic_Syntax/basic-operations/isnan-zh.md) [`isreal`](Basic_Syntax/basic-operations/isreal-zh.md) [`issymm`](Basic_Syntax/basic-operations/issymm-zh.md) [`members`](Basic_Syntax/script-variables/members-zh.md) [`putenv`](Basic_Syntax/basic-operations/putenv-zh.md) [`rmfield`](Basic_Syntax/script-variables/rmfield-zh.md) [`setstr`](Basic_Syntax/basic-operations/setstr-zh.md) [`show`](Basic_Syntax/basic-operations/show-zh.md) [`strsplt`](Basic_Syntax/basic-operations/strsplt-zh.md) [`strtod`](Basic_Syntax/basic-operations/strtod-zh.md) [`strtol`](Basic_Syntax/basic-operations/strtol-zh.md) [`system`](Basic_Syntax/basic-operations/system-zh.md) [`tic`](Basic_Syntax/basic-operations/tic-zh.md) [`tmpnam`](Basic_Syntax/basic-operations/tmpnam-zh.md) [`toc`](Basic_Syntax/basic-operations/toc-zh.md) [`type`](Basic_Syntax/basic-operations/type-zh.md) [`what`](Basic_Syntax/basic-operations/what-zh.md) [`who`](Basic_Syntax/basic-operations/who-zh.md) [`whos`](Basic_Syntax/basic-operations/whos-zh.md)

</div>

### [函数](Basic_Syntax/functions/functions-overview-zh.md)

自定义函数的使用和说明，同时还介绍了与远场分析和色度学分析相关的函数。

<div class="cmd-index" data-cmd-index>

[`bestoverlap`](Basic_Syntax/functions/built-in-functions/bestoverlap-zh.md) [`chromaspacexy`](Basic_Syntax/functions/built-in-functions/chromaspacexy-zh.md) [`chromatch`](Basic_Syntax/functions/built-in-functions/chromatch-zh.md) [`chromatchfun`](Basic_Syntax/functions/built-in-functions/chromatchfun-zh.md) [`chromatchuv`](Basic_Syntax/functions/built-in-functions/chromatchuv-zh.md) [`chromatchxy`](Basic_Syntax/functions/built-in-functions/chromatchxy-zh.md) [`clearfunctions`](Basic_Syntax/functions/clearfunctions-zh.md) [`farfield2dintegrate`](Basic_Syntax/functions/built-in-functions/farfield2dintegrate-zh.md) [`farfieldas`](Basic_Syntax/functions/built-in-functions/farfieldas-zh.md) [`farfieldeql`](Basic_Syntax/functions/built-in-functions/farfieldeql-zh.md) [`farfieldeql2d`](Basic_Syntax/functions/built-in-functions/farfieldeql2d-zh.md) [`farfieldeqlprepareneardata`](Basic_Syntax/functions/built-in-functions/farfieldeqlprepareneardata-zh.md) [`farfieldpolar`](Basic_Syntax/functions/built-in-functions/farfieldpolar-zh.md) [`focusingfield`](Basic_Syntax/functions/built-in-functions/focusingfield-zh.md) [`grating`](Basic_Syntax/functions/built-in-functions/grating-zh.md) [`gratingorder`](Basic_Syntax/functions/built-in-functions/gratingorder-zh.md) [`gratingordercount`](Basic_Syntax/functions/built-in-functions/gratingordercount-zh.md) [`gratingperiod`](Basic_Syntax/functions/built-in-functions/gratingperiod-zh.md) [`gratingpolar`](Basic_Syntax/functions/built-in-functions/gratingpolar-zh.md) [`gratingu`](Basic_Syntax/functions/built-in-functions/gratingu-zh.md) [`gratingvector`](Basic_Syntax/functions/built-in-functions/gratingvector-zh.md) [`lightsource`](Basic_Syntax/functions/built-in-functions/lightsource-zh.md) [`nargin`](Basic_Syntax/functions/nargin-zh.md) [`nargout`](Basic_Syntax/functions/nargout-zh.md) [`overlap`](Basic_Syntax/functions/built-in-functions/overlap-zh.md) [`peaks`](Basic_Syntax/functions/built-in-functions/peaks-zh.md) [`stackdipole`](Basic_Syntax/functions/built-in-functions/stackdipole-zh.md) [`stackfield`](Basic_Syntax/functions/built-in-functions/stackfield-zh.md) [`stackpurcell`](Basic_Syntax/functions/built-in-functions/stackpurcell-zh.md) [`stackrt`](Basic_Syntax/functions/built-in-functions/stackrt-zh.md) [`topoparamstogradient`](Basic_Syntax/functions/built-in-functions/topoparamstogradient-zh.md) [`topoparamstoindex`](Basic_Syntax/functions/built-in-functions/topoparamstoindex-zh.md) [`topoparamstominfeaturegradient`](Basic_Syntax/functions/built-in-functions/topoparamstominfeaturegradient-zh.md) [`topoparamstominfeaturesizeindicator`](Basic_Syntax/functions/built-in-functions/topoparamstominfeaturesizeindicator-zh.md)

</div>

### [基础数学](Basic_Syntax/basic-maths/basic-maths-overview-zh.md)

三角函数、对数函数、指数函数、幂函数等各类基本初等函数以及求绝对值、求实、虚部等基础的数学操作。

<div class="cmd-index" data-cmd-index>

[`abs`](Basic_Syntax/basic-maths/abs-zh.md) [`acos`](Basic_Syntax/basic-maths/acos-zh.md) [`acosd`](Basic_Syntax/basic-maths/acosd-zh.md) [`all`](Basic_Syntax/basic-maths/all-zh.md) [`angle`](Basic_Syntax/basic-maths/angle-zh.md) [`any`](Basic_Syntax/basic-maths/any-zh.md) [`asin`](Basic_Syntax/basic-maths/asin-zh.md) [`asind`](Basic_Syntax/basic-maths/asind-zh.md) [`atan`](Basic_Syntax/basic-maths/atan-zh.md) [`atan2`](Basic_Syntax/basic-maths/atan2-zh.md) [`atan2d`](Basic_Syntax/basic-maths/atan2d-zh.md) [`atand`](Basic_Syntax/basic-maths/atand-zh.md) [`cart2cyl`](Basic_Syntax/basic-maths/cart2cyl-zh.md) [`cart2sph`](Basic_Syntax/basic-maths/cart2sph-zh.md) [`ceil`](Basic_Syntax/basic-maths/ceil-zh.md) [`compan`](Basic_Syntax/basic-maths/compan-zh.md) [`complement`](Basic_Syntax/basic-maths/complement-zh.md) [`conj`](Basic_Syntax/basic-maths/conj-zh.md) [`cos`](Basic_Syntax/basic-maths/cos-zh.md) [`cosd`](Basic_Syntax/basic-maths/cosd-zh.md) [`cross`](Basic_Syntax/basic-maths/cross-zh.md) [`cumprod`](Basic_Syntax/basic-maths/cumprod-zh.md) [`cumsum`](Basic_Syntax/basic-maths/cumsum-zh.md) [`cyl2sph`](Basic_Syntax/basic-maths/cyl2sph-zh.md) [`dot`](Basic_Syntax/basic-maths/dot-zh.md) [`exp`](Basic_Syntax/basic-maths/exp-zh.md) [`eye`](Basic_Syntax/basic-maths/eye-zh.md) [`findpeaks`](Basic_Syntax/basic-maths/findpeaks-zh.md) [`fix`](Basic_Syntax/basic-maths/fix-zh.md) [`flip`](Basic_Syntax/basic-maths/flip-zh.md) [`floor`](Basic_Syntax/basic-maths/floor-zh.md) [`frexp`](Basic_Syntax/basic-maths/frexp-zh.md) [`imag`](Basic_Syntax/basic-maths/imag-zh.md) [`indexbyxy`](Basic_Syntax/basic-maths/indexbyxy-zh.md) [`inf`](Basic_Syntax/basic-maths/inf-zh.md) [`int`](Basic_Syntax/basic-maths/int-zh.md) [`intersection`](Basic_Syntax/basic-maths/intersection-zh.md) [`iscolumn`](Basic_Syntax/basic-maths/iscolumn-zh.md) [`isrow`](Basic_Syntax/basic-maths/isrow-zh.md) [`ldexp`](Basic_Syntax/basic-maths/ldexp-zh.md) [`length`](Basic_Syntax/basic-maths/length-zh.md) [`linspace`](Basic_Syntax/basic-maths/linspace-zh.md) [`log`](Basic_Syntax/basic-maths/log-zh.md) [`log10`](Basic_Syntax/basic-maths/log10-zh.md) [`logspace`](Basic_Syntax/basic-maths/logspace-zh.md) [`max`](Basic_Syntax/basic-maths/max-zh.md) [`maxi`](Basic_Syntax/basic-maths/maxi-zh.md) [`meshgrid`](Basic_Syntax/basic-maths/meshgrid-zh.md) [`min`](Basic_Syntax/basic-maths/min-zh.md) [`mini`](Basic_Syntax/basic-maths/mini-zh.md) [`mod`](Basic_Syntax/basic-maths/mod-zh.md) [`nan`](Basic_Syntax/basic-maths/nan-zh.md) [`ndgrid`](Basic_Syntax/basic-maths/ndgrid-zh.md) [`ones`](Basic_Syntax/basic-maths/ones-zh.md) [`pow`](Basic_Syntax/basic-maths/pow-zh.md) [`prod`](Basic_Syntax/basic-maths/prod-zh.md) [`rand`](Basic_Syntax/basic-maths/rand-zh.md) [`real`](Basic_Syntax/basic-maths/real-zh.md) [`rem`](Basic_Syntax/basic-maths/rem-zh.md) [`reshape`](Basic_Syntax/basic-maths/reshape-zh.md) [`rot90`](Basic_Syntax/basic-maths/rot90-zh.md) [`round`](Basic_Syntax/basic-maths/round-zh.md) [`sign`](Basic_Syntax/basic-maths/sign-zh.md) [`sin`](Basic_Syntax/basic-maths/sin-zh.md) [`sind`](Basic_Syntax/basic-maths/sind-zh.md) [`size`](Basic_Syntax/basic-maths/size-zh.md) [`sizeof`](Basic_Syntax/basic-maths/sizeof-zh.md) [`sort`](Basic_Syntax/basic-maths/sort-zh.md) [`sort2`](Basic_Syntax/basic-maths/sort2-zh.md) [`sph2cart`](Basic_Syntax/basic-maths/sph2cart-zh.md) [`sqrt`](Basic_Syntax/basic-maths/sqrt-zh.md) [`squeeze`](Basic_Syntax/basic-maths/squeeze-zh.md) [`srand`](Basic_Syntax/basic-maths/srand-zh.md) [`sum`](Basic_Syntax/basic-maths/sum-zh.md) [`tan`](Basic_Syntax/basic-maths/tan-zh.md) [`tand`](Basic_Syntax/basic-maths/tand-zh.md) [`union`](Basic_Syntax/basic-maths/union-zh.md) [`zeros`](Basic_Syntax/basic-maths/zeros-zh.md)

</div>

### [高等数学](Basic_Syntax/advanced-maths/advanced-maths-overview-zh.md)

用于微积分计算、傅里叶分析和插值等高等数学运算的函数。

<div class="cmd-index" data-cmd-index>

[`czt`](Basic_Syntax/advanced-maths/czt-zh.md) [`czt1d`](Basic_Syntax/advanced-maths/czt1d-zh.md) [`dft`](Basic_Syntax/advanced-maths/dft-zh.md) [`diff`](Basic_Syntax/advanced-maths/diff-zh.md) [`fft`](Basic_Syntax/advanced-maths/fft-zh.md) [`fft2`](Basic_Syntax/advanced-maths/fft2-zh.md) [`fftshift`](Basic_Syntax/advanced-maths/fftshift-zh.md) [`fftw`](Basic_Syntax/advanced-maths/fftw-zh.md) [`filter`](Basic_Syntax/advanced-maths/filter-zh.md) [`ifft`](Basic_Syntax/advanced-maths/ifft-zh.md) [`ifft2`](Basic_Syntax/advanced-maths/ifft2-zh.md) [`integrate`](Basic_Syntax/advanced-maths/integrate-zh.md) [`interp`](Basic_Syntax/advanced-maths/interp-zh.md) [`pchip`](Basic_Syntax/advanced-maths/pchip-zh.md)

</div>

### [矩阵运算](Basic_Syntax/matrix-calculations/matrix-calculations-overview-zh.md)

基本的矩阵操作和与求解矩阵方程相关的函数。

<div class="cmd-index" data-cmd-index>

[`backsub`](Basic_Syntax/matrix-calculations/backsub-zh.md) [`balance`](Basic_Syntax/matrix-calculations/balance-zh.md) [`chol`](Basic_Syntax/matrix-calculations/chol-zh.md) [`det`](Basic_Syntax/matrix-calculations/det-zh.md) [`diag`](Basic_Syntax/matrix-calculations/diag-zh.md) [`eig`](Basic_Syntax/matrix-calculations/eig-zh.md) [`factor`](Basic_Syntax/matrix-calculations/factor-zh.md) [`full`](Basic_Syntax/matrix-calculations/full-zh.md) [`hess`](Basic_Syntax/matrix-calculations/hess-zh.md) [`inv`](Basic_Syntax/matrix-calculations/inv-zh.md) [`lu`](Basic_Syntax/matrix-calculations/lu-zh.md) [`lyap`](Basic_Syntax/matrix-calculations/lyap-zh.md) [`mnorm`](Basic_Syntax/matrix-calculations/mnorm-zh.md) [`norm`](Basic_Syntax/matrix-calculations/norm-zh.md) [`ode`](Basic_Syntax/matrix-calculations/ode-zh.md) [`permute`](Basic_Syntax/matrix-calculations/permute-zh.md) [`pinv`](Basic_Syntax/matrix-calculations/pinv-zh.md) [`poly`](Basic_Syntax/matrix-calculations/poly-zh.md) [`qr`](Basic_Syntax/matrix-calculations/qr-zh.md) [`rank`](Basic_Syntax/matrix-calculations/rank-zh.md) [`rcond`](Basic_Syntax/matrix-calculations/rcond-zh.md) [`schur`](Basic_Syntax/matrix-calculations/schur-zh.md) [`solve`](Basic_Syntax/matrix-calculations/solve-zh.md) [`sparse`](Basic_Syntax/matrix-calculations/sparse-zh.md) [`spconvert`](Basic_Syntax/matrix-calculations/spconvert-zh.md) [`svd`](Basic_Syntax/matrix-calculations/svd-zh.md) [`sylv`](Basic_Syntax/matrix-calculations/sylv-zh.md) [`symm`](Basic_Syntax/matrix-calculations/symm-zh.md) [`trace`](Basic_Syntax/matrix-calculations/trace-zh.md) [`tril`](Basic_Syntax/matrix-calculations/tril-zh.md) [`triu`](Basic_Syntax/matrix-calculations/triu-zh.md) [`vpnorm`](Basic_Syntax/matrix-calculations/vpnorm-zh.md)

</div>

## [数据获取](getting-data/getting-data-overview-zh.md)

函数包括查询对象属性与结果数据、判断是否含有指定数据，以及从光源、监视器或分析组获取结果。

<div class="cmd-index" data-cmd-index>

[`get`](getting-data/get-zh.md) [`getattribute`](getting-data/getattribute-zh.md) [`getcommands`](getting-data/getcommands-zh.md) [`getdata`](getting-data/getdata-zh.md) [`getdataset`](getting-data/getdataset-zh.md) [`getdipolepower`](getting-data/getdipolepower-zh.md) [`getelectric`](getting-data/getelectric-zh.md) [`getemeanalysis`](getting-data/getemeanalysis-zh.md) [`getemesweep`](getting-data/getemesweep-zh.md) [`getmagnetic`](getting-data/getmagnetic-zh.md) [`getnamed`](getting-data/getnamed-zh.md) [`getnumber`](getting-data/getnumber-zh.md) [`getparameter`](getting-data/getparameter-zh.md) [`getparentdata`](getting-data/getparentdata-zh.md) [`getports`](getting-data/getports-zh.md) [`getprogrampath`](getting-data/getprogrampath-zh.md) [`getrawdata`](getting-data/getrawdata-zh.md) [`getrectangle`](getting-data/getrectangle-zh.md) [`getresult`](getting-data/getresult-zh.md) [`getresultdata`](getting-data/getresultdata-zh.md) [`getsolverdata`](getting-data/getsolverdata-zh.md) [`getsourceintensity`](getting-data/getsourceintensity-zh.md) [`getsourcelist`](getting-data/getsourcelist-zh.md) [`getsourcenorm`](getting-data/getsourcenorm-zh.md) [`getsourcepower`](getting-data/getsourcepower-zh.md) [`getsweepoptdata`](getting-data/getsweepoptdata-zh.md) [`getunits`](getting-data/getunits-zh.md) [`getworkpath`](getting-data/getworkpath-zh.md) [`havedata`](getting-data/havedata-zh.md) [`havesweepoptdata`](getting-data/havesweepoptdata-zh.md) [`ishomogeneity`](getting-data/ishomogeneity-zh.md) [`selectparent`](getting-data/selectparent-zh.md)

</div>

## [对象属性列表](object-properties-list-zh.md)

汇总 `get` 返回、`set` 可写的全部属性：按对象类型与 INTERCONNECT 元件逐个列出，并区分求解器维度、元件选项不同时产生的变体。

<div class="cmd-index" data-cmd-index>

[`Structures`](object-properties-list-zh.md#structures) [`Groups`](object-properties-list-zh.md#groups) [`Solvers and mesh`](object-properties-list-zh.md#solvers-and-mesh) [`Sources`](object-properties-list-zh.md#sources) [`Ports`](object-properties-list-zh.md#ports) [`Monitors`](object-properties-list-zh.md#monitors) [`Doping objects`](object-properties-list-zh.md#doping-objects) [`Interconnect elements`](object-properties-list-zh.md#interconnect-elements)

</div>

## [对象设置](setting-objects/setting-objects-overview-zh.md)

函数用以添加对象、设置对象、操作对象以及材料的添加和设置。

<div class="cmd-index" data-cmd-index>

[`add2dpolygon`](setting-objects/add2dpolygon-zh.md) [`add2drect`](setting-objects/add2drect-zh.md) [`addanalysisgroup`](setting-objects/addanalysisgroup-zh.md) [`addarcwaveguide`](setting-objects/addarcwaveguide-zh.md) [`addassemblygroup`](setting-objects/addassemblygroup-zh.md) [`addcircle`](setting-objects/addcircle-zh.md) [`addcirclering`](setting-objects/addcirclering-zh.md) [`addcone`](setting-objects/addcone-zh.md) [`adddipole`](setting-objects/adddipole-zh.md) [`addelement`](setting-objects/addelement-zh.md) [`addellipse`](setting-objects/addellipse-zh.md) [`addellipsering`](setting-objects/addellipsering-zh.md) [`addemeindex`](setting-objects/addemeindex-zh.md) [`addemeport`](setting-objects/addemeport-zh.md) [`addemeprofile`](setting-objects/addemeprofile-zh.md) [`addequation`](setting-objects/addequation-zh.md) [`addfieldmonitor`](setting-objects/addfieldmonitor-zh.md) [`addgaussiansource`](setting-objects/addgaussiansource-zh.md) [`addgroup`](setting-objects/addgroup-zh.md) [`addimportgeneration`](setting-objects/addimportgeneration-zh.md) [`addimportnk`](setting-objects/addimportnk-zh.md) [`addimportsource`](setting-objects/addimportsource-zh.md) [`addindexmonitor`](setting-objects/addindexmonitor-zh.md) [`addlineartaper`](setting-objects/addlineartaper-zh.md) [`addlinearwaveguide`](setting-objects/addlinearwaveguide-zh.md) [`addmaterial`](setting-objects/addmaterial-zh.md) [`addmodeport`](setting-objects/addmodeport-zh.md) [`addmodesource`](setting-objects/addmodesource-zh.md) [`addmonitor2dataset`](setting-objects/addmonitor2dataset-zh.md) [`addobject`](setting-objects/addobject-zh.md) [`addparametervariable`](setting-objects/addparametervariable-zh.md) [`addphotoniccrystal`](setting-objects/addphotoniccrystal-zh.md) [`addplanarsolid`](setting-objects/addplanarsolid-zh.md) [`addplane`](setting-objects/addplane-zh.md) [`addpoly`](setting-objects/addpoly-zh.md) [`addportgroup`](setting-objects/addportgroup-zh.md) [`addpowermonitor`](setting-objects/addpowermonitor-zh.md) [`addpyramid`](setting-objects/addpyramid-zh.md) [`addrect`](setting-objects/addrect-zh.md) [`addresultvariable`](setting-objects/addresultvariable-zh.md) [`addsector`](setting-objects/addsector-zh.md) [`addsetupvariable`](setting-objects/addsetupvariable-zh.md) [`addsidewallarc`](setting-objects/addsidewallarc-zh.md) [`addsidewallbezier`](setting-objects/addsidewallbezier-zh.md) [`addsidewalllinear`](setting-objects/addsidewalllinear-zh.md) [`addsphere`](setting-objects/addsphere-zh.md) [`addstructuregroup`](setting-objects/addstructuregroup-zh.md) [`addsweep`](setting-objects/addsweep-zh.md) [`addsweepparameter`](setting-objects/addsweepparameter-zh.md) [`addsweepresult`](setting-objects/addsweepresult-zh.md) [`addtfsf`](setting-objects/addtfsf-zh.md) [`addtimemonitor`](setting-objects/addtimemonitor-zh.md) [`addtogroup`](setting-objects/addtogroup-zh.md) [`addtriangle`](setting-objects/addtriangle-zh.md) [`addvertex`](setting-objects/addvertex-zh.md) [`autoarrange`](setting-objects/autoarrange-zh.md) [`connect`](setting-objects/connect-zh.md) [`copy`](setting-objects/copy-zh.md) [`createcompound`](setting-objects/createcompound-zh.md) [`deletesweep`](setting-objects/deletesweep-zh.md) [`delvertex`](setting-objects/delvertex-zh.md) [`disable`](setting-objects/disable-zh.md) [`disconnect`](setting-objects/disconnect-zh.md) [`enable`](setting-objects/enable-zh.md) [`flipelement`](setting-objects/flipelement-zh.md) [`getmaterial`](setting-objects/getmaterial-zh.md) [`getmaterialmodel`](setting-objects/getmaterialmodel-zh.md) [`getsweep`](setting-objects/getsweep-zh.md) [`importnk`](setting-objects/importnk-zh.md) [`importnk2`](setting-objects/importnk2-zh.md) [`insertsweep`](setting-objects/insertsweep-zh.md) [`loadfullportmodes`](setting-objects/loadfullportmodes-zh.md) [`pin`](setting-objects/pin-zh.md) [`removeallportmodes`](setting-objects/removeallportmodes-zh.md) [`removefromgroup`](setting-objects/removefromgroup-zh.md) [`removesweepparameter`](setting-objects/removesweepparameter-zh.md) [`removesweepresult`](setting-objects/removesweepresult-zh.md) [`rotateelement`](setting-objects/rotateelement-zh.md) [`select`](setting-objects/select-zh.md) [`selectall`](setting-objects/selectall-zh.md) [`selectpartial`](setting-objects/selectpartial-zh.md) [`set`](setting-objects/set-zh.md) [`setemeanalysis`](setting-objects/setemeanalysis-zh.md) [`setexpression`](setting-objects/setexpression-zh.md) [`setmaterial`](setting-objects/setmaterial-zh.md) [`setnamed`](setting-objects/setnamed-zh.md) [`setposition`](setting-objects/setposition-zh.md) [`setrectangle`](setting-objects/setrectangle-zh.md) [`setsourcesignal`](setting-objects/setsourcesignal-zh.md) [`setsweep`](setting-objects/setsweep-zh.md) [`shiftselect`](setting-objects/shiftselect-zh.md) [`shiftselectpartial`](setting-objects/shiftselectpartial-zh.md) [`switchtobackview`](setting-objects/switchtobackview-zh.md) [`switchtobottomview`](setting-objects/switchtobottomview-zh.md) [`switchtofrontview`](setting-objects/switchtofrontview-zh.md) [`switchtoleftview`](setting-objects/switchtoleftview-zh.md) [`switchtorightview`](setting-objects/switchtorightview-zh.md) [`switchtotopview`](setting-objects/switchtotopview-zh.md) [`switchtoXYview`](setting-objects/switchtoxyview-zh.md) [`switchtoZXview`](setting-objects/switchtozxview-zh.md) [`switchtoZYview`](setting-objects/switchtozyview-zh.md) [`unpin`](setting-objects/unpin-zh.md) [`unselectall`](setting-objects/unselectall-zh.md) [`updateindexmonitor`](setting-objects/updateindexmonitor-zh.md)

</div>

## [仿真](simulation/simulation-overview-zh.md)

函数主要用以设置工程仿真相关的参数和控制工程的运行。

<div class="cmd-index" data-cmd-index>

[`addeme`](simulation/addeme-zh.md) [`addfdcharge`](simulation/addfdcharge-zh.md) [`addfde`](simulation/addfde-zh.md) [`addfdfd`](simulation/addfdfd-zh.md) [`addfdtd`](simulation/addfdtd-zh.md) [`addjob`](simulation/addjob-zh.md) [`addmesh`](simulation/addmesh-zh.md) [`addrcwa`](simulation/addrcwa-zh.md) [`clearjobs`](simulation/clearjobs-zh.md) [`emepropagate`](simulation/emepropagate-zh.md) [`emesweep`](simulation/emesweep-zh.md) [`getresourceinfo`](simulation/getresourceinfo-zh.md) [`listjobs`](simulation/listjobs-zh.md) [`run`](simulation/run-zh.md) [`runanalysis`](simulation/runanalysis-zh.md) [`runjobs`](simulation/runjobs-zh.md) [`runsetup`](simulation/runsetup-zh.md) [`runsweep`](simulation/runsweep-zh.md) [`solvemode`](simulation/solvemode-zh.md) [`switchtodesign`](simulation/switchtodesign-zh.md) [`switchtorun`](simulation/switchtorun-zh.md)

</div>

## [数据可视化](data-visualization/data-visualization-overview-zh.md)

脚本命令包括不同类型的绘图函数，以及可视化窗口与绘图结果的修饰命令。

<div class="cmd-index" data-cmd-index>

[`add2visualizer`](data-visualization/add2visualizer-zh.md) [`close`](data-visualization/close-zh.md) [`closeall`](data-visualization/closeall-zh.md) [`figure`](data-visualization/figure-zh.md) [`holdoff`](data-visualization/holdoff-zh.md) [`holdon`](data-visualization/holdon-zh.md) [`image`](data-visualization/image-zh.md) [`legend`](data-visualization/legend-zh.md) [`mesh`](data-visualization/mesh-zh.md) [`plot`](data-visualization/plot-zh.md) [`plotyy`](data-visualization/plotyy-zh.md) [`polar`](data-visualization/polar-zh.md) [`rlim`](data-visualization/rlim-zh.md) [`smithchart`](data-visualization/smithchart-zh.md) [`subplot`](data-visualization/subplot-zh.md) [`surf`](data-visualization/surf-zh.md) [`surfsph`](data-visualization/surfsph-zh.md) [`thetalim`](data-visualization/thetalim-zh.md) [`title`](data-visualization/title-zh.md) [`vectorplot`](data-visualization/vectorplot-zh.md) [`visualize`](data-visualization/visualize-zh.md) [`xlabel`](data-visualization/xlabel-zh.md) [`xlim`](data-visualization/xlim-zh.md) [`y2lim`](data-visualization/y2lim-zh.md) [`ylabel`](data-visualization/ylabel-zh.md) [`ylabel2`](data-visualization/ylabel2-zh.md) [`ylim`](data-visualization/ylim-zh.md) [`zlabel`](data-visualization/zlabel-zh.md)

</div>

## [杂项](miscellaneous/miscellaneous-overview-zh.md)

包括工作区内的各种操作：在脚本工作区中，用户可以借助 GUI 对现有变量执行诸如打印、绘制等基本操作。

<div class="cmd-index" data-cmd-index>

[`print`](miscellaneous/print-zh.md)

</div>
