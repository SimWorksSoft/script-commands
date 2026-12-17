---
title: addjob
description: Adds simulation file to the job manager queue.
keywords: addjob,Simulation,仿真
businessId: Script-Commands_addjob
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: simulation
editor: markdown
dateCreated: 2022-06-14T08:40:58.420Z
---

# addjob

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`FDCharge`](https://simworks.net/en/solver/FDCharge)
**Description**
Adds simulation file to the job manager queue.

**Syntax**
|Code|Function|
|:---|:---|
|`addjob('file_path', 'solver_type');`|Adds simulation file specified by *'file_path'* to the job manager queue.|

**Example**
Adds simulation file to job manager.
```msf
addjob('D:\test_file.mpps', 'FDTD');

```

**See also**
[`runjobs`](runjobs.md)
