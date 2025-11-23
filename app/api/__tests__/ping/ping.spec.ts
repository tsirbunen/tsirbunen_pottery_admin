import { expect } from '@jest/globals'
import { getTestClient } from '../utils/test-client'
import { PingTestDocument } from './schema.generated'

describe('Api connection', () => {
  it('Query "ping" returns "pong"', async () => {
    const graphQLClient = getTestClient()
    const query = PingTestDocument
    const response = await graphQLClient.request(query)

    expect(response.ping).toBe('pong')
  })
})
