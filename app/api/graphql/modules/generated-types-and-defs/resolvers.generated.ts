/* This file was automatically generated. DO NOT UPDATE MANUALLY. */
    import type   { Resolvers } from './types.generated';
    import    { categories as Query_categories } from './../category/resolvers/Query/categories';
import    { ping as Query_ping } from './../query/resolvers/Query/ping';
import    { Category } from './../category/resolvers/Category';
    export const resolvers: Resolvers = {
      Query: { categories: Query_categories,ping: Query_ping },
      
      
      Category: Category
    }