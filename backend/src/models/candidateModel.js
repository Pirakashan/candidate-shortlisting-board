let candidates = require('../data/seedData');

class CandidateModel {
  // Get all candidates
  static getAll() {
    return candidates;
  }

  // Get candidate by ID
  static getById(id) {
    return candidates.find(c => c.id === parseInt(id));
  }

  // Search candidates by name
  static search(query) {
    if (!query) return candidates;
    const lowerQuery = query.toLowerCase();
    return candidates.filter(c => 
      c.name.toLowerCase().includes(lowerQuery)
    );
  }

  // Filter by status
  static filterByStatus(status) {
    if (!status || status === 'ALL') return candidates;
    return candidates.filter(c => c.status === status);
  }

  // Combined search and filter
  static searchAndFilter(query, status) {
    let results = candidates;

    if (query) {
      const lowerQuery = query.toLowerCase();
      results = results.filter(c => 
        c.name.toLowerCase().includes(lowerQuery)
      );
    }

    if (status && status !== 'ALL') {
      results = results.filter(c => c.status === status);
    }

    return results;
  }

  // Sort by name
  static sortByName(candidateList, order = 'asc') {
    return [...candidateList].sort((a, b) => {
      if (order === 'asc') {
        return a.name.localeCompare(b.name);
      }
      return b.name.localeCompare(a.name);
    });
  }

  // Update candidate status
  static updateStatus(id, status) {
    const candidateIndex = candidates.findIndex(c => c.id === parseInt(id));
    if (candidateIndex === -1) return null;

    const validStatuses = ['APPLIED', 'SHORTLISTED', 'REJECTED'];
    if (!validStatuses.includes(status)) {
      throw new Error('Invalid status');
    }

    candidates[candidateIndex].status = status;
    return candidates[candidateIndex];
  }

  // Add note to candidate
  static addNote(id, noteText) {
    const candidate = candidates.find(c => c.id === parseInt(id));
    if (!candidate) return null;

    const newNote = {
      id: candidate.notes.length + 1,
      text: noteText,
      timestamp: new Date().toISOString()
    };

    candidate.notes.push(newNote);
    return candidate;
  }

  // Delete note from candidate
  static deleteNote(candidateId, noteId) {
    const candidate = candidates.find(c => c.id === parseInt(candidateId));
    if (!candidate) return null;

    candidate.notes = candidate.notes.filter(n => n.id !== parseInt(noteId));
    return candidate;
  }
}

module.exports = CandidateModel;