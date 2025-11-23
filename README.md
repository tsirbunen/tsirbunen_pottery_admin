## TSIRBUNEN POTTERY ADMIN

This is an app for managing Tsirbunen Pottery products that will be available for viewing (and possibly purchase) on a public site in 2026 (link coming later).


#### RUN THE APP
Currently this app is only available locally. 
**`npm run dev`**
**`npm run build`** and then **`npm run start`**


#### TESTING

#### UNIT TESTS

**[Vitest](https://vitest.dev)** was selected for unit testing. All Vitest unit test files should have the identifier ".test." and be placed close to the code they are testing.

To run all unit tests in watch mode:
**`npm run test:unit`**

To run test files with names containing certain words, give that as an argument. For example, to run test files containing the term **page** run
**`npm run test:unit -- page`**

You can also give the specific file name and code line:
**`npm run test:unit -- app/page.test.tsx:5`**

Or give a pattern that should be present in the test name, for example **page**:
**`npm run test:unit -- --testNamePattern page`**

To run a single test file in VSC in debug mode (with breakpoints): 
* open a test file
* select from **Run and Debug** the **Vitest: Debug current file**
* add your breakpoints
* click the **Continue**-button to actually run the tests

![Vitest debugging in VSC](assets/debug-vitest-vscode.png)

#### API TESTS

Api testing is implemented with **[jest](https://jestjs.io/)**. All these test files should have the identifier ".api-spec." and be placed in __tests__ folder. Note that the api service must be running when running the tests! Then run the tests with
**`npm run test:api`**


#### E2E TESTS

Playwright was selected for E2E testing.


### CODE STYLE AND LAYOUT FORMATTING

Biome is used for style and code checking (automatic explicit fixes on save in VSCode). 

To check if there are style errors or warnings:
**`npm run lint`**

To see only the style errors:
**`npm run lint -- --diagnostic-level=error`**

To enforce style in all files:
**`biome format --write`**


### TYPE GENERATION

**[Codegen code generation](https://the-guild.dev/graphql/codegen/docs/getting-started)** is used in this project for automatic type generation (to make it easier to use same types in the api and the ui). To generate the types from scratch or after making changes to the GraphQL schema:
**`npm run generate:graphql-types`**

Code generation details:
- Entities are "defined" in **schema.graphql** files in api in  **api/graphql/modules**.
- Respective types and type definitions are generated into the general **generated-types-and-defs** folder. The resolver skeletons are generated into a **resolvers** folder just next to each schema file. Note: Only the resolver skeletons are created and only when they do not exist yet. Existing resolvers are not overwritten when generating code. The generated files have the extension **.generated.ts**.
- Schema defined in api is used to generate types also for the ui (**graphql-types.generated.ts**). 
- Schema defined in api is also used when generating types for queries and mutations in the ui: Type files are generated next to the schema files in **ui/api-service/graphql**.
- Schema defined in api is also used when generating types for api tests.


### MISCELLANEOUS
- Validation: For validating incoming data (at the api service) and user input (UI forms), and data queried from document database, JSON schemas together with the **[Ajv JSON Schema validator](https://ajv.js.org/)** were chosen.


