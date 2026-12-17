---
title: readascii
description: readascii reads the file identified by the FILENAME. The file is opened with read access, and all of the contents are read. The entities in the file are...
keywords: readascii,Data Input and Output,数据的导入和导出
businessId: Script-Commands_readascii
language: en-US
sort:
published: true
date: 2026-12-14T00:00:00.000Z
tags: data-input-and-output
editor: markdown
dateCreated: 2022-12-13T07:23:18.418Z
---

# readascii

[`FDTD`](https://simworks.net/en/solver/FDTD) · [`FDFD`](https://simworks.net/en/solver/FDFD) · [`FDE`](https://simworks.net/en/solver/FDE) · [`EME`](https://simworks.net/en/solver/EME) · [`FDCharge`](https://simworks.net/en/solver/FDCharge) · [`RCWA`](https://simworks.net/en/solver/RCWA) · [`STACK`](https://simworks.net/en/solver/STACK) · [`INTERCONNECT`](https://simworks.net/en/solver/INTERCONNECT)
**Description**
`readascii` reads the file identified by the FILENAME. The file is opened with read access, and all of the contents are read. The entities in the file are installed in the global symbol table, overwriting any existing entities. Upon completion the file is closed.

**Syntax**
|Code|Function|
|:---|:---|
|`out = readascii( FILENAME )`|Reads ASCII data from a file named *FILENAME*.|
|`out = readascii( FILENAME, X )`|Reads ASCII data from a file named *FILENAME* into struct variable *X*.|

**Example**
Reads ASCII data from the file named *bunch_of_data_in_a_file*.
```msf
readascii ('bunch_of_data_in_a_file');    
```

The second form of the function allows the data in the file to be read into struct variable X. The global-symbol-table is untouched (except for X).

```msf
 readascii ('bunch_of_data', X); 
```       
The contents of the file bunch_of_data are read and stored in the struct variable X. Except for the creation/modification of the variable X, the global-symbol-table is unchanged.

**See also**
[`fclose`](fclose.md), [`getline`](../basic-operations/getline.md), [`fread`](fread.md), [`readm`](readm.md), [`writem`](writem.md), [`writeascii`](writeascii.md)
