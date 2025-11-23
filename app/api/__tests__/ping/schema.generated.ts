import type * as Types from '../../graphql/modules/generated-types-and-defs/types.generated';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type PingTestQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type PingTestQuery = { __typename?: 'Query', ping?: string | null };


export const PingTestDocument = gql`
    query PingTest {
  ping
}
    `;
export type PingTestQueryResult = Apollo.QueryResult<PingTestQuery, PingTestQueryVariables>;