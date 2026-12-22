---
title: bestoverlap
description: 介绍函数中 `bestoverlap` 命令的用途、语法和示例。
keywords: bestoverlap,Functions,函数
businessId: Script-Commands_bestoverlap
language: zh-CN
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# bestoverlap

[`FDE`](https://simworks.net/solver/FDE)

**描述**

在使用 `bestoverlap` 函数之前，必须先将用于比较的目标模式（例如 `model_1`）添加到 _Mode Workspace_ 中。重新求解模式后，该函数会计算当前模式列表中与存储在 _Mode Workspace_ 内的目标模式（例如 `model_2`）最匹配的模式索引。最佳匹配通过最大化上述定义的重叠积分的绝对值来确定。

**语法**

|代码|功能|
|:---|:---|
|`mode_id = bestoverlap('mode_name');`|计算与目标模式 _mode_name_ 最匹配的模式索引。_mode_name_ 是存储在 _Mode Workspace_ 中的目标模式名称，_mode_id_ 是当前模式列表中最佳匹配模式的索引。|

**示例**

在案例 [Polarization Converter Using A Tapered Waveguide](https://www.simworks.net/case-detail/polarization-converter-using-a-tapered-waveguide) 中，将 _model_3_ 作为目标模式进行匹配。重新求解模式后，模式列表中的 _model_4_ 被识别为最佳匹配模式。

```msf
mode_id = bestoverlap('model_3')
```

结果：
```msf
mode_id = 4
```

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/bestoverlap_mode_3.png)
