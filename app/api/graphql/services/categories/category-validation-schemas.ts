export const categoryJsonSchema = {
  title: 'Category',
  description: 'Category data schema',
  type: 'object',
  required: ['code', 'name'],
  properties: {
    code: {
      title: 'Code',
      type: 'string',
      minLength: 3
    },
    name: {
      title: 'Name',
      type: 'string',
      minLength: 1
    }
  },
  additionalProperties: false
}
