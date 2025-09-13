const InterviewTestService = require('../services/interviewTestService');

class InterviewTestController {

  static async create(req, res, next) {
    try {
      const data = req.body;
      const result = await InterviewTestService.create(data);

      res.status(201).json({
        success: true,
        message: 'Record created successfully',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  static async getAll(req, res, next) {
    try {
      const filters = req.query;
      const result = await InterviewTestService.getAll(filters);

      res.status(200).json({
        success: true,
        message: 'Records retrieved successfully',
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  static async getById(req, res, next) {
    try {
      const { id } = req.params;
      const result = await InterviewTestService.getById(parseInt(id));

      res.status(200).json({
        success: true,
        message: 'Record retrieved successfully',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  static async update(req, res, next) {
    try {
      const { id } = req.params;
      const data = req.body;
      
      const result = await InterviewTestService.update(parseInt(id), data);

      res.status(200).json({
        success: true,
        message: 'Record updated successfully',
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  static async delete(req, res, next) {
    try {
      const { id } = req.params;
      const exists = await InterviewTestService.exists(parseInt(id));
      if (!exists) {
        return res.status(404).json({
          success: false,
          error: 'Record not found'
        });
      }

      await InterviewTestService.delete(parseInt(id));

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  static async health(req, res) {
    res.status(200).json({
      success: true,
      message: 'Interview Tests API is healthy',
      timestamp: new Date().toISOString()
    });
  }
}

module.exports = InterviewTestController; 