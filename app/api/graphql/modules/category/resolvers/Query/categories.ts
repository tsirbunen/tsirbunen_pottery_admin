import { fetchCategories } from '@/app/api/graphql/services/categories/category-service'
import type { QueryResolvers } from './../../../generated-types-and-defs/types.generated'

export const categories: NonNullable<QueryResolvers['categories']> = async (_parent, _arg, _ctx) => {
  /* Implement Query.categories resolver logic here */
  const categories = await fetchCategories()

  return categories
}
