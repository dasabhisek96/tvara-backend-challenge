const Joi = require('joi');
const createInterviewTestSchema = Joi.object({
  name: Joi.string().trim().max(255).allow(null, ''),
  field_1: Joi.alternatives().try(
    Joi.object(),
    Joi.array(),
    Joi.string().custom((value, helpers) => {
      try {
        JSON.parse(value);
        return value;
      } catch (error) {
        return helpers.error('any.invalid');
      }
    }, 'JSON validation')
  ).allow(null).messages({
    'any.invalid': 'field_1 must be valid JSON'
  }),
  field_2: Joi.number().integer().allow(null),
  field_3: Joi.boolean().allow(null)
});

// Schema for updating an interview test record (all fields optional)
const updateInterviewTestSchema = Joi.object({
  name: Joi.string().trim().max(255).allow(null, ''),
  field_1: Joi.alternatives().try(
    Joi.object(),
    Joi.array(),
    Joi.string().custom((value, helpers) => {
      try {
        JSON.parse(value);
        return value;
      } catch (error) {
        return helpers.error('any.invalid');
      }
    }, 'JSON validation')
  ).allow(null).messages({
    'any.invalid': 'field_1 must be valid JSON'
  }),
  field_2: Joi.number().integer().allow(null),
  field_3: Joi.boolean().allow(null)
}).min(1); // At least one field must be provided for update

// Schema for query parameters
const queryParamsSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  field_2_min: Joi.number().integer(),
  field_2_max: Joi.number().integer(),
  field_3: Joi.boolean(),
  name: Joi.string().trim(),
  sort_by: Joi.string().valid('id', 'created_at', 'name', 'field_2').default('created_at'),
  sort_order: Joi.string().valid('asc', 'desc').default('desc')
});

// Schema for ID parameter
const idParamSchema = Joi.object({
  id: Joi.number().integer().positive().required()
});

module.exports = {
  createInterviewTestSchema,
  updateInterviewTestSchema,
  queryParamsSchema,
  idParamSchema
}; 