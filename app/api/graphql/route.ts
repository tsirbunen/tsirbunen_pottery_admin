import { createSchema, createYoga } from 'graphql-yoga'
import { resolvers } from './modules/generated-types-and-defs/resolvers.generated'
import { typeDefs } from './modules/generated-types-and-defs/typeDefs.generated'

const getSchemaWrappedWithDirectives = () => {
  const graphQLSchema = createSchema({ typeDefs, resolvers: { ...resolvers } })
  return graphQLSchema
}

// Custom plugin to mask the stack trace of the original error
const maskStackTracePlugin = {
  // biome-ignore lint/suspicious/noExplicitAny: Not known yet
  onResultProcess({ result }: { result: { errors?: Array<{ extensions?: any }> } }) {
    if (Array.isArray(result.errors)) {
      result.errors = result.errors.map((err) => {
        console.error(`Original error: ${err.extensions?.originalError?.message}`)

        const extensions = {
          ...err.extensions,
          originalError: {
            ...err.extensions?.originalError,
            stack: 'Stack not available in production'
          }
        }

        return { ...err, extensions }
      })
    }
  }
}

const { handleRequest } = createYoga({
  schema: getSchemaWrappedWithDirectives(),
  graphqlEndpoint: '/api/graphql',
  fetchAPI: { Response },
  plugins: [maskStackTracePlugin]
})

export { handleRequest as GET, handleRequest as POST, handleRequest as OPTIONS }
