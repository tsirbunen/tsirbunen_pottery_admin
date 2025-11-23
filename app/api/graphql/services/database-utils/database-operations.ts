import type { DatabaseCollectionEnum, DB, Doc } from './database-connection'

export async function fetchDocsFromCloud(collection: DatabaseCollectionEnum, db: DB): Promise<Doc[]> {
  const snapshot = await db.collection(collection).get()
  const docs = snapshot.docs

  return docs
}
