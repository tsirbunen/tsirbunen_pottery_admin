import { GraphQLClient } from 'graphql-request'

const TEST_ENDPOINT = 'http://localhost:3000/api/graphql'

export function getTestClient(token?: string) {
  if (token) {
    return new GraphQLClient(TEST_ENDPOINT, {
      headers: {
        authorization: token
      }
    })
  }

  return new GraphQLClient(TEST_ENDPOINT)
}
