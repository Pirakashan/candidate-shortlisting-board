const express = require('express');
const router = express.Router();
const CandidateController = require('../controllers/candidateController');

// Get all candidates (with optional filters)
router.get('/', CandidateController.getAllCandidates);

// Get single candidate
router.get('/:id', CandidateController.getCandidateById);

// Update candidate status
router.patch('/:id/status', CandidateController.updateCandidateStatus);

// Add note to candidate
router.post('/:id/notes', CandidateController.addNote);

// Delete note from candidate
router.delete('/:candidateId/notes/:noteId', CandidateController.deleteNote);

module.exports = router;