import Ajv from 'ajv'
import AjvErrors from 'ajv-errors'
import AjvFormats from 'ajv-formats'
import { categoryJsonSchema } from '../categories/category-validation-schemas'

enum ValidationTarget {
  Category = 'CATEGORY'
}

const validator = new Ajv({ allErrors: true, strict: false, $data: true })
AjvFormats(validator)
AjvErrors(validator)

validator.addSchema(categoryJsonSchema, ValidationTarget.Category)

function validate(data: unknown, target: ValidationTarget) {
  const targetValidator = validator.getSchema(target)
  if (!targetValidator) {
    throw new Error(`No validator found for target: ${target}`)
  }

  // NOTE: Calling this function sets the errors for this data and target so we cannot
  // skip this step and get errors without it!
  targetValidator(data)

  if (!targetValidator.errors) {
    return null
  }

  return targetValidator.errors
    .map((error) => {
      const path = error.instancePath ? `Property "${error.instancePath.replace('/', '')}": ` : 'Object: '
      return `${path}${error.message}`
    })
    .join('; ')
}

export { validator, validate, ValidationTarget }
