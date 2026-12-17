# SimWorks Script Commands Documentation

This repository is the release library for SimWorks script commands documentation. The documents and resources here match the website release.

# Basic Syntax Overview

The basic syntax part introduces the fundamental elements of the software script language such as data types, flow control structures, user-defined functions, and the details about the usage of the built-in mathematical and physical functions. 

## Script Variables

This section introduces the basic data types and operation rules. We provide various powerful data types and corresponding operations for users to process different kinds of data. Furthermore, some commonly-used mathematical and physical constants and special characters are predefined for convenient usage.

[Learn more>>](src/Basic_Syntax/script-variables/script-variables-overview.md)

## Functions

This section introduces the user-defined function and advanced built-in analysis functions used to process the complicated physical problems.

[Learn more>>](src/Basic_Syntax/functions/functions-overview.md)

## Data Input and Output

This section describes the functions about the data initialization, import and export.

[Learn more>>](src/Basic_Syntax/data-input-and-output/data-input-and-output-overview.md)

## Program Control Flow

This section describes the functions to control the program flow.

[Learn more>>](src/Basic_Syntax/program-control-flow/program-control-flow-overview.md)

## Basic Operations

This section introduces the basic operations including various operations on variables, file operations and data type conversion.

[Learn more>>](src/Basic_Syntax/basic-operations/basic-operations-overview.md)

## Basic Maths

This section describes elementary functions including trigonometric, logarithmic, exponential and power functions, and basic mathematical operations.

[Learn more>>](src/Basic_Syntax/basic-maths/basic-maths-overview.md)

## Advanced Maths

This section introduces the functions used in the numerical integration & difference, interpolation, and Fourier analysis.

[Learn more>>](src/Basic_Syntax/advanced-maths/advanced-maths-overview.md)

## Matrix Calculations

The section introduces the functions used in linear algebra and solving equations.

[Learn more>>](src/Basic_Syntax/matrix-calculations/matrix-calculations-overview.md)

## Local Preview

```bash
npm install
npm start
```

Default entry:

http://127.0.0.1:4175/knowledge-base/Script-Commands_script-commands-overview?source=SCRIPT_COMMANDS

- On start, the viewer reads `src/catalog.json` and `src/**/*.md`
- Saving `.md` / `catalog.json` triggers auto refresh
- Use `?lang=en-US` to switch to English; set `PORT` to change the port (default `4175`)

## Document Validation

```bash
npm run lint
npm run fix
```
