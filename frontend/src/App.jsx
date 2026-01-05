import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://127.0.0.1:5000/api/candidates';


// ==================== SERVICE LAYER ====================
const candidateService = {
  getAllCandidates: async (filters = {}) => {
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.status) params.append('status', filters.status);
      if (filters.sort) params.append('sort', filters.sort);
      const response = await axios.get(`${API_URL}?${params.toString()}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  updateStatus: async (id, status) => {
    try {
      const response = await axios.patch(`${API_URL}/${id}/status`, { status });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  addNote: async (id, note) => {
    try {
      const response = await axios.post(`${API_URL}/${id}/notes`, { note });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  deleteNote: async (candidateId, noteId) => {
    try {
      const response = await axios.delete(`${API_URL}/${candidateId}/notes/${noteId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

// ==================== COMPONENTS ====================

// SearchBar Component
const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search by name..."
        value={searchTerm}
        onChange={handleSearch}
        className="search-input"
      />
    </div>
  );
};

// FilterBar Component
const FilterBar = ({ onFilterChange, onSortChange, currentStatus }) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="status-filter">Status:</label>
        <select 
          id="status-filter"
          value={currentStatus}
          onChange={(e) => onFilterChange(e.target.value)}
          className="filter-select"
        >
          <option value="ALL">All</option>
          <option value="APPLIED">Applied</option>
          <option value="SHORTLISTED">Shortlisted</option>
          <option value="REJECTED">Rejected</option>
        </select>
      </div>
      
      <button 
        onClick={() => onSortChange('name')}
        className="sort-button"
      >
        Sort A-Z
      </button>
    </div>
  );
};

// CandidateList Component
const CandidateList = ({ candidates, selectedCandidate, onSelectCandidate, loading }) => {
  const getStatusClass = (status) => {
    switch(status) {
      case 'APPLIED': return 'status-applied';
      case 'SHORTLISTED': return 'status-shortlisted';
      case 'REJECTED': return 'status-rejected';
      default: return '';
    }
  };

  const getExperienceBadge = (level) => {
    const colors = {
      'Intern': '#6366f1',
      'Junior': '#10b981',
      'Mid': '#f59e0b'
    };
    return { backgroundColor: colors[level] || '#6b7280' };
  };

  if (loading) {
    return (
      <div className="candidate-list">
        <div className="loading">Loading candidates...</div>
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="candidate-list">
        <div className="no-results">No candidates found</div>
      </div>
    );
  }

  return (
    <div className="candidate-list">
      {candidates.map(candidate => (
        <div 
          key={candidate.id}
          className={`candidate-card ${selectedCandidate?.id === candidate.id ? 'selected' : ''} ${candidate.status === 'REJECTED' ? 'rejected' : ''}`}
          onClick={() => onSelectCandidate(candidate)}
        >
          <div className="candidate-header">
            <h3 className="candidate-name">{candidate.name}</h3>
            <span 
              className="experience-badge"
              style={getExperienceBadge(candidate.experienceLevel)}
            >
              {candidate.experienceLevel}
            </span>
          </div>
          
          <p className="candidate-role">{candidate.role}</p>
          
          <div className="candidate-skills">
            {candidate.skills.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
          
          <div className="candidate-footer">
            <span className={`status-badge ${getStatusClass(candidate.status)}`}>
              {candidate.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

// CandidateDetails Component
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

// ==================== MAIN APP ====================

function App() {
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    status: 'ALL',
    sort: ''
  });

  // Fetch candidates on mount and when filters change
  useEffect(() => {
    fetchCandidates();
  }, [filters]);

  const fetchCandidates = async () => {
    try {
      setLoading(true);
      const response = await candidateService.getAllCandidates(filters);
      setCandidates(response.data);
      
      // Update selected candidate if it exists in new list
      if (selectedCandidate) {
        const updatedSelected = response.data.find(c => c.id === selectedCandidate.id);
        setSelectedCandidate(updatedSelected || null);
      }
    } catch (error) {
      console.error('Error fetching candidates:', error);
      alert('Failed to load candidates. Make sure backend is running on port 5000');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchTerm) => {
    setFilters(prev => ({ ...prev, search: searchTerm }));
  };

  const handleFilterChange = (status) => {
    setFilters(prev => ({ ...prev, status }));
  };

  const handleSortChange = (sortType) => {
    setFilters(prev => ({ ...prev, sort: sortType }));
  };

  const handleSelectCandidate = (candidate) => {
    setSelectedCandidate(candidate);
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await candidateService.updateStatus(id, status);
      await fetchCandidates();
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Failed to update candidate status');
    }
  };

  const handleAddNote = async (id, note) => {
    try {
      await candidateService.addNote(id, note);
      await fetchCandidates();
    } catch (error) {
      console.error('Error adding note:', error);
      alert('Failed to add note');
    }
  };

  const handleDeleteNote = async (candidateId, noteId) => {
    try {
      await candidateService.deleteNote(candidateId, noteId);
      await fetchCandidates();
    } catch (error) {
      console.error('Error deleting note:', error);
      alert('Failed to delete note');
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Candidate Shortlisting Board</h1>
      </header>

      <div className="app-container">
        <div className="left-pane">
          <div className="controls">
            <SearchBar onSearch={handleSearch} />
            <FilterBar 
              onFilterChange={handleFilterChange}
              onSortChange={handleSortChange}
              currentStatus={filters.status}
            />
          </div>
          <CandidateList 
            candidates={candidates}
            selectedCandidate={selectedCandidate}
            onSelectCandidate={handleSelectCandidate}
            loading={loading}
          />
        </div>

        <div className="right-pane">
          <CandidateDetails 
            candidate={selectedCandidate}
            onStatusUpdate={handleStatusUpdate}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
          />
        </div>
      </div>
    </div>
  );
}

export default App;