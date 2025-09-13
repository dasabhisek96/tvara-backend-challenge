const express = require('express');
const InterviewTestController = require('../controllers/interviewTestController');
const { validateBody, validateQuery, validateParams } = require('../middleware/validation');
const {
  createInterviewTestSchema,
  updateInterviewTestSchema,
  queryParamsSchema,
  idParamSchema
} = require('../validation/schemas');

const router = express.Router();
router.get('/health', InterviewTestController.health);
router.get('/', validateQuery(queryParamsSchema), InterviewTestController.getAll);
router.get('/:id', validateParams(idParamSchema), InterviewTestController.getById);
router.post('/', validateBody(createInterviewTestSchema), InterviewTestController.create);
router.put('/:id', validateParams(idParamSchema), validateBody(updateInterviewTestSchema), InterviewTestController.update);
router.delete('/:id', validateParams(idParamSchema), InterviewTestController.delete );
module.exports = router; 