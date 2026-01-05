import { useState } from 'react';

const CandidateDetails = ({ candidate, onStatusUpdate, onAddNote, onDeleteNote }) => {
  const [newNote, setNewNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);

  if (!candidate) {
    return (
      <div className="candidate-details">
        <div className="no-selection">
          <p>Select a candidate to view details</p>
        </div>
      </div>
    );
  }

  const handleStatusUpdate = async (newStatus) => {
    await onStatusUpdate(candidate.id, newStatus);
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (newNote.trim()) {
      setIsAddingNote(true);
      await onAddNote(candidate.id, newNote);
      setNewNote('');
      setIsAddingNote(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="candidate-details">
      <div className="details-header">
        <div>
          <h2>{candidate.name}</h2>
          <p className="role-title">{candidate.role}</p>
        </div>
        <span className={`status-badge status-${candidate.status.toLowerCase()}`}>
          {candidate.status}
        </span>
      </div>

      <div className="details-section">
        <h3>Contact Information</h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Email:</span>
            <span>{candidate.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Phone:</span>
            <span>{candidate.phone}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Applied:</span>
            <span>{formatDate(candidate.appliedDate)}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Experience:</span>
            <span>{candidate.experienceLevel}</span>
          </div>
        </div>
      </div>

      <div className="details-section">
        <h3>Skills</h3>
        <div className="skills-container">
          {candidate.skills.map((skill, index) => (
            <span key={index} className="skill-tag-large">{skill}</span>
          ))}
        </div>
      </div>

      <div className="details-section">
        <h3>Actions</h3>
        <div className="action-buttons">
          <button 
            onClick={() => handleStatusUpdate('SHORTLISTED')}
            disabled={candidate.status === 'SHORTLISTED'}
            className="btn btn-success"
          >
            ✓ Shortlist
          </button>
          <button 
            onClick={() => handleStatusUpdate('REJECTED')}
            disabled={candidate.status === 'REJECTED'}
            className="btn btn-danger"
          >
            ✗ Reject
          </button>
          {(candidate.status === 'SHORTLISTED' || candidate.status === 'REJECTED') && (
            <button 
              onClick={() => handleStatusUpdate('APPLIED')}
              className="btn btn-secondary"
            >
              ↻ Reset to Applied
            </button>
          )}
        </div>
      </div>

      <div className="details-section">
        <h3>Notes ({candidate.notes.length})</h3>
        
        <form onSubmit={handleAddNote} className="note-form">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Add a note about this candidate..."
            className="note-input"
            rows="3"
          />
          <button 
            type="submit" 
            disabled={!newNote.trim() || isAddingNote}
            className="btn btn-primary"
          >
            {isAddingNote ? 'Adding...' : 'Add Note'}
          </button>
        </form>

        <div className="notes-list">
          {candidate.notes.length === 0 ? (
            <p className="no-notes">No notes yet</p>
          ) : (
            candidate.notes.map(note => (
              <div key={note.id} className="note-item">
                <div className="note-content">
                  <p>{note.text}</p>
                  <span className="note-timestamp">
                    {formatTimestamp(note.timestamp)}
                  </span>
                </div>
                <button 
                  onClick={() => onDeleteNote(candidate.id, note.id)}
                  className="btn-delete-note"
                  title="Delete note"
                >
                  ✕
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateDetails;