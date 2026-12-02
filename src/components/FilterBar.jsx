import React from 'react';

function FilterBar({ searchQuery, setSearchQuery, filterStatus, setFilterStatus }) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        className="search-input"
        placeholder="Cari judul tugas atau mata kuliah..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      <div className="filter-buttons">
        <button
          className={filterStatus === 'semua' ? 'active' : ''}
          onClick={() => setFilterStatus('semua')}
        >
          Semua
        </button>
        <button
          className={filterStatus === 'belum' ? 'active' : ''}
          onClick={() => setFilterStatus('belum')}
        >
          Belum Selesai
        </button>
        <button
          className={filterStatus === 'selesai' ? 'active' : ''}
          onClick={() => setFilterStatus('selesai')}
        >
          Selesai
        </button>
      </div>
    </div>
  );
}

export default FilterBar;