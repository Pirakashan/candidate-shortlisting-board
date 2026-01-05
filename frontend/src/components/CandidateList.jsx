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

export default CandidateList;