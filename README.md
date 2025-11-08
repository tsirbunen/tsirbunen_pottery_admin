## TSIRBUNEN POTTERY ADMIN

This is an app for managing Tsirbunen Pottery products that will be available for viewing (and possibly purchase) on a public site in 2026 (link coming later).


#### RUN THE APP
Currently this app is only available locally. 
**`npm run dev`**
**`npm run build`** and then **`npm run start`**


#### TESTING

##### UNIT TESTS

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

##### E2E TESTS

Playwright was selected for E2E testing.


#### CODE STYLE AND LAYOUT FORMATTING

Biome is used for style and code checking (automatic explicit fixes on save in VSCode). 

To check if there are style errors or warnings:
**`npm run lint`**

To see only the style errors:
**`npm run lint -- --diagnostic-level=error`**

To enforce style in all files:
**`biome format --write`**


