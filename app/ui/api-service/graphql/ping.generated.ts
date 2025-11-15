import type * as Types from '../../types/graphql-types.generated';

export type PingQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type PingQuery = { __typename?: 'Query', ping?: string | null };
