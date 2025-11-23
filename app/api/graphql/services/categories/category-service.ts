import type { Category } from '../../modules/generated-types-and-defs/types.generated'
import { DatabaseCollectionEnum, type Doc, db } from '../database-utils/database-connection'
import { fetchDocsFromCloud } from '../database-utils/database-operations'
import { hasValue } from '../utils/hasValue'
import { ValidationTarget, validate } from '../utils/validator'

export async function fetchCategories(): Promise<Category[]> {
  const docs = await fetchDocsFromCloud(DatabaseCollectionEnum.categories, db)

  // We return the valid categories without information of invalid ones on purpose
  return docs.map((doc) => toValidCategory(doc)).filter(hasValue)
}

export function toValidCategory(doc: Doc): Category | null {
  const data = doc.data()

  const validationErrors = validate(data, ValidationTarget.Category)

  if (validationErrors) {
    console.warn(`Invalid category data for doc id ${doc.id}:`, validationErrors)
    return null
  }

  return { code: data.code, name: data.name }
}
