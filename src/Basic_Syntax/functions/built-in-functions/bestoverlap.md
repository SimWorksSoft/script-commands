---
title: bestoverlap
description: Before using the bestoverlap function, the target mode for comparison (e.g., model_1) must first be added to the _Mode Workspace_. After re-solving for the...
keywords: bestoverlap,Functions,函数
businessId: Script-Commands_bestoverlap
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: functions
editor: markdown
dateCreated: 2022-12-27T07:25:22.150Z
---

# bestoverlap

[`FDE`](https://simworks.net/en/solver/FDE)
**Description**

Before using the `bestoverlap` function, the target mode for comparison (e.g., `model_1`) must first be added to the _Mode Workspace_. After re-solving for the modes, this function will calculate the index of the mode in the current mode list (e.g., `model_2`) that best matches the target mode stored in the _Mode Workspace_. The best match is determined by maximizing the absolute value of the overlap integral defined above.

**Syntax**

|Code|Function|
|:---|:---|
|`mode_id = bestoverlap('mode_name');`| Calculates the index of the mode that best matches the target mode _mode_name_. _mode_name_ is the name of the target mode stored in the _Mode Workspace_, and _mode_id_ is the index of the best matching mode in the current mode list.|

**Example**

In the case study [Polarization Converter Using A Tapered Waveguide](https://www.simworks.net/case-detail/polarization-converter-using-a-tapered-waveguide), _model_3_ is used as the target mode for matching. After re-solving for the modes, _model_4_ in the mode list is identified as the best matching mode.

```msf
mode_id = bestoverlap('model_3')
```

Result:
```msf
mode_id = 4
```

![](https://simworksofficial-files.oss-cn-beijing.aliyuncs.com/mdfile/resources/img/bestoverlap_mode_3.png)
