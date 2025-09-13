const supabase = require('../config/database');

class InterviewTestService {
  static TABLE_NAME = 'Interview_Tests';

  /**
   * Create a new interview test record
   * @param {Object} data - The data to create
   * @returns {Promise<Object>} Created record
   */
  static async create(data) {
    try {
      if (data.field_1 && typeof data.field_1 === 'string') {
        data.field_1 = JSON.parse(data.field_1);
      }

      const { data: result, error } = await supabase
        .from(this.TABLE_NAME)
        .insert([data])
        .select()
        .single();

      if (error) {
        throw new Error(`Failed to create record: ${error.message}`);
      }

      return result;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all interview test records with filtering and pagination
   * @param {Object} filters - Query filters and pagination options
   * @returns {Promise<Object>} Records with pagination info
   */
  static async getAll(filters = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        field_2_min,
        field_2_max,
        field_3,
        name,
        sort_by = 'created_at',
        sort_order = 'desc'
      } = filters;

      let query = supabase.from(this.TABLE_NAME).select('*', { count: 'exact' });
      if (field_2_min !== undefined) {
        query = query.gte('field_2', field_2_min);
      }
      if (field_2_max !== undefined) {
        query = query.lte('field_2', field_2_max);
      }
      if (field_3 !== undefined) {
        query = query.eq('field_3', field_3);
      }
      if (name) {
        query = query.ilike('name', `%${name}%`);
      }

      // Apply sorting
      query = query.order(sort_by, { ascending: sort_order === 'asc' });

      // Apply pagination
      const offset = (page - 1) * limit;
      query = query.range(offset, offset + limit - 1);

      const { data: records, error, count } = await query;

      if (error) {
        throw new Error(`Failed to fetch records: ${error.message}`);
      }

      const totalPages = Math.ceil(count / limit);

      return {
        data: records,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: count,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1
        }
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get a single interview test record by ID
   * @param {number} id - Record ID
   * @returns {Promise<Object>} Single record
   */
  static async getById(id) {
    try {
      const { data: result, error } = await supabase
        .from(this.TABLE_NAME)
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          throw new Error('Record not found');
        }
        throw new Error(`Failed to fetch record: ${error.message}`);
      }

      return result;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update an interview test record
   * @param {number} id - Record ID
   * @param {Object} data - Data to update
   * @returns {Promise<Object>} Updated record
   */
  static async update(id, data) {
    try {
      if (data.field_1 && typeof data.field_1 === 'string') {
        data.field_1 = JSON.parse(data.field_1);
      }

      const { data: result, error } = await supabase
        .from(this.TABLE_NAME)
        .update(data)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        if (error.code === 'PGRST116') {
          throw new Error('Record not found');
        }
        throw new Error(`Failed to update record: ${error.message}`);
      }

      return result;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Delete an interview test record
   * @param {number} id - Record ID
   * @returns {Promise<boolean>} Success status
   */
  static async delete(id) {
    try {
      const { error } = await supabase
        .from(this.TABLE_NAME)
        .delete()
        .eq('id', id);

      if (error) {
        throw new Error(`Failed to delete record: ${error.message}`);
      }

      return true;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Check if a record exists
   * @param {number} id - Record ID
   * @returns {Promise<boolean>} Existence status
   */
  static async exists(id) {
    try {
      const { data, error } = await supabase
        .from(this.TABLE_NAME)
        .select('id')
        .eq('id', id)
        .single();

      if (error && error.code !== 'PGRST116') {
        throw new Error(`Failed to check record existence: ${error.message}`);
      }

      return !!data;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = InterviewTestService; 