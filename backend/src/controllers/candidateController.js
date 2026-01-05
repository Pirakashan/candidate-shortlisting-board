const CandidateModel = require('../models/candidateModel');

class CandidateController {
  // Get all candidates with optional filters
  static getAllCandidates(req, res) {
    try {
      const { search, status, sort } = req.query;
      
      let candidates = CandidateModel.searchAndFilter(search, status);
      
      if (sort === 'name') {
        candidates = CandidateModel.sortByName(candidates, 'asc');
      }

      res.json({
        success: true,
        data: candidates,
        count: candidates.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching candidates',
        error: error.message
      });
    }
  }

  // Get single candidate by ID
  static getCandidateById(req, res) {
    try {
      const candidate = CandidateModel.getById(req.params.id);
      
      if (!candidate) {
        return res.status(404).json({
          success: false,
          message: 'Candidate not found'
        });
      }

      res.json({
        success: true,
        data: candidate
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error fetching candidate',
        error: error.message
      });
    }
  }

  // Update candidate status
  static updateCandidateStatus(req, res) {
    try {
      const { status } = req.body;
      
      if (!status) {
        return res.status(400).json({
          success: false,
          message: 'Status is required'
        });
      }

      const candidate = CandidateModel.updateStatus(req.params.id, status);
      
      if (!candidate) {
        return res.status(404).json({
          success: false,
          message: 'Candidate not found'
        });
      }

      res.json({
        success: true,
        message: 'Status updated successfully',
        data: candidate
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message
      });
    }
  }

  // Add note to candidate
  static addNote(req, res) {
    try {
      const { note } = req.body;
      
      if (!note || !note.trim()) {
        return res.status(400).json({
          success: false,
          message: 'Note text is required'
        });
      }

      const candidate = CandidateModel.addNote(req.params.id, note.trim());
      
      if (!candidate) {
        return res.status(404).json({
          success: false,
          message: 'Candidate not found'
        });
      }

      res.json({
        success: true,
        message: 'Note added successfully',
        data: candidate
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error adding note',
        error: error.message
      });
    }
  }

  // Delete note from candidate
  static deleteNote(req, res) {
    try {
      const { candidateId, noteId } = req.params;
      
      const candidate = CandidateModel.deleteNote(candidateId, noteId);
      
      if (!candidate) {
        return res.status(404).json({
          success: false,
          message: 'Candidate not found'
        });
      }

      res.json({
        success: true,
        message: 'Note deleted successfully',
        data: candidate
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Error deleting note',
        error: error.message
      });
    }
  }
}

module.exports = CandidateController;