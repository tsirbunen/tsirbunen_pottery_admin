## TSIRBUNEN POTTERY ADMIN

This is an app for managing Tsirbunen Pottery products that will be available for viewing (and possibly purchase) on a public site in 2026 (link coming later).


#### RUN THE APP
Currently this app is only available locally. 

In the dev mode:
`npm run dev`

In the prod mode:
`npm run build` and `npm run start`


#### CODE STYLE AND LAYOUT FORMATTING

Biome is used for style and code checking (automatic explicit fixes on save in VSCode). 

To check if there are style errors or warnings:
`npm run lint`

To see only the style errors:
`npm run lint -- --diagnostic-level=error`

To enforce style in all files:
`biome format --write`

