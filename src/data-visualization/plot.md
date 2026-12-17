---
title: plot
description: Plots a 2D line plot according to the designated data.
keywords: plot,Data Visualization,数据可视化
businessId: Script-Commands_plot
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-visualization
editor: markdown
dateCreated: 2022-06-14T08:41:08.154Z
---

# plot

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
Plots a 2D line plot according to the designated data.

**Syntax**
|Code|Function|
|:---|:---|
|`plot(X, Y);`|Plots a 2D figure according to the data *X*, *Y*.|
|`plot(X, Y, 'line_type');`|Plots a 2D figure with specified line style, marker and color designated by *'line_type'* according to the data *X*, *Y*. |
|`plot(X1, Y1, ..., Xn, Yn);` or `plot(X1, Y1, linespec1, ..., Xn, Yn, linespecn);`|Plots multiple curves in one command. The first syntax takes paired X and Y axis data as inputs, plotting all these datasets sequentially on the same figure. The second syntax allows you to customize properties like line style, color, and marker type for each individual line. |

There are the line styles, markers and colors that can be used:

(1) line styles:

|Code|Line Style|Display|
|:---|:---|:---|
|`'-'`| solid line style|![solid_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/solid_line_style.png)|
|`'--'`| dashed line style |![dash_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/dash_line_style.png)|
|`':'`| dotted line style|![dot_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/dot_line_style.png)|
|`'-.'`| dash-dot line style|![dashdot_line_style.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/dashdot_line_style.png)|

(2) line markers:

|Code|Marker|Display|
|:---|:---|:---:|
|`'+'`|plus  marker|![ssplus.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssplus.png)|
|`'o'`|circle  marker|![sscircle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sscircle.png)|
|`'*'`|star marker|![ssstar.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssstar.png)|
|`'.'`|dot marker|![ssdot.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssdot.png)|
|`'x'`|cross marker|![sscross.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sscross.png)|
|`'s'`|square marker|![sssquare.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sssquare.png)|
|`'d'`|diamond marker|![ssdiamond.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssdiamond.png)|
|`'^'`|upward triangle marker|![ssuptriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssuptriangle.png)|
|`'v'`|downward triangle marker| ![ssdowntriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssdowntriangle.png)|
|`'<'`|leftward triangle marker| ![sslefttriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sslefttriangle.png)|
|`'>'`|rightward triangle marker| ![ssrighttriangle.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/ssrighttriangle.png)|
|`'p'`|pentagram marker|![sspentagram.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sspentagram.png)|
|`'h'`|hexagram marker|![sshexagram.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/sshexagram.png)|

(3) line colors:
|Code|	Color|Display|
|:---|:---|:---|
|`'k'`| black|![black_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/black_color.png)|
|`'r'`| red |![red_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/red_color.png) |
|`'g'`| green|![green_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/green_color.png)  |
|`'b'`| blue |![blue_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/blue_color.png) |
|`'c'`| cyan | ![cyan_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/cyan_color.png) |
|`'m'`| magenta | ![magenta_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/magenta_color.png) |
|`'y'`| yellow | ![yellow_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/yellow_color.png) |
|`'w'`| white |![white_color.png](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/white_color.png) |

When no color is specified in the line specification, the plot automatically cycles through a set of 7 default colors in sequence, repeating the cycle for additional lines.

**Example**
Plot the sin function.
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
Result:

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/plot_example_sine_function.png)

**See also**
[`figure`](figure.md)
