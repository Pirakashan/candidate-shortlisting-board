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

export default FilterBar;