import type * as Types from '../../graphql/modules/generated-types-and-defs/types.generated';

import { gql } from '@apollo/client';
import * as Apollo from '@apollo/client';
export type CategoriesTestQueryVariables = Types.Exact<{ [key: string]: never; }>;


export type CategoriesTestQuery = { __typename?: 'Query', categories: Array<{ __typename?: 'Category', code: string, name: string }> };


export const CategoriesTestDocument = gql`
    query CategoriesTest {
  categories {
    code
    name
  }
}
    `;
export type CategoriesTestQueryResult = Apollo.QueryResult<CategoriesTestQuery, CategoriesTestQueryVariables>;