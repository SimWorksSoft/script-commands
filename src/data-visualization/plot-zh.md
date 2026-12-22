---
title: plot
description: 介绍数据可视化中 `plot` 命令的用途、语法和示例。
keywords: plot,Data Visualization,数据可视化
businessId: Script-Commands_plot
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# plot

[`FDTD`](https://simworks.net/solver/FDTD) · [`FDFD`](https://simworks.net/solver/FDFD) · [`FDE`](https://simworks.net/solver/FDE) · [`EME`](https://simworks.net/solver/EME) · [`FDCharge`](https://simworks.net/solver/FDCharge) · [`RCWA`](https://simworks.net/solver/RCWA) · [`STACK`](https://simworks.net/solver/STACK) · [`INTERCONNECT`](https://simworks.net/solver/INTERCONNECT)

**描述**
根据指定数据绘制二维折线图。

**语法**
|代码|功能|
|:---|:---|
|`plot(X, Y);`|根据数据 *X*、*Y* 绘制二维图形。|
|`plot(X, Y, 'line_type');`|根据数据 *X*、*Y*，使用由 *'line_type'* 指定的线型、标记和颜色绘制二维图形。|
|`plot(X1, Y1, ..., Xn, Yn);` 或 `plot(X1, Y1, linespec1, ..., Xn, Yn, linespecn);`|在一条命令中绘制多条曲线。第一种语法接收成对的 X 和 Y 轴数据作为输入，在同一张图上依次绘制所有数据集。第二种语法允许为每条曲线单独自定义线型、颜色和标记类型等属性。|

以下为可用的线型、标记和颜色：

(1) 线型：

|代码|线型|显示效果|
|:---|:---|:---|
|`'-'`| 实线|![solid_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/solid_line_style.png)|
|`'--'`| 虚线 |![dash_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/dash_line_style.png)|
|`':'`| 点线|![dot_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/dot_line_style.png)|
|`'-.'`| 点划线|![dashdot_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/dashdot_line_style.png)|

(2) 标记：

|代码|标记|显示效果|
|:---|:---|:---:|
|`'+'`|加号标记|![ssplus.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssplus.png)|
|`'o'`|圆圈标记|![sscircle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sscircle.png)|
|`'*'`|星号标记|![ssstar.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssstar.png)|
|`'.'`|点标记|![ssdot.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssdot.png)|
|`'x'`|叉号标记|![sscross.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sscross.png)|
|`'s'`|正方形标记|![sssquare.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sssquare.png)|
|`'d'`|菱形标记|![ssdiamond.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssdiamond.png)|
|`'^'`|上三角形标记|![ssuptriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssuptriangle.png)|
|`'v'`|下三角形标记| ![ssdowntriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssdowntriangle.png)|
|`'<'`|左三角形标记| ![sslefttriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sslefttriangle.png)|
|`'>'`|右三角形标记| ![ssrighttriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssrighttriangle.png)|
|`'p'`|五角星标记|![sspentagram.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sspentagram.png)|
|`'h'`|六角星标记|![sshexagram.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sshexagram.png)|

(3) 线条颜色：
|代码|颜色|显示效果|
|:---|:---|:---|
|`'k'`| 黑色|![black_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/black_color.png)|
|`'r'`| 红色 |![red_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/red_color.png) |
|`'g'`| 绿色|![green_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/green_color.png)  |
|`'b'`| 蓝色 |![blue_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/blue_color.png) |
|`'c'`| 青色 | ![cyan_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/cyan_color.png) |
|`'m'`| 品红色 | ![magenta_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/magenta_color.png) |
|`'y'`| 黄色 | ![yellow_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/yellow_color.png) |
|`'w'`| 白色 |![white_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/white_color.png) |

在线型说明中未指定颜色时，绘图会自动按顺序循环使用一组 7 种默认颜色，并在绘制更多曲线时重复该循环。

**示例**
绘制正弦函数。
```msf
# prepare data
pi = 3.1415926;
x = linspace(0, 2*pi, 100);
y = sin(x); 

# plot sine function
figure; 
plot(x, y, 'r'); 
title('y=sinx');  
xlabel('x'); 
ylabel('y');  
```
结果：

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/plot_example_sine_function.png)

**另见**
[`figure`](figure-zh.md)
