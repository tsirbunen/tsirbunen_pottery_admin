import type * as Types from '../../types/graphql-types.generated';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type PingQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type PingQuery = { __typename?: 'Query', ping?: string | null };


export const PingDocument = gql`
    query Ping {
  ping
}
    `;
export type PingQueryResult = Apollo.QueryResult<PingQuery, PingQueryVariables>;