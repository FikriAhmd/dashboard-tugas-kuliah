import React, { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [judul, setJudul] = useState('');
  const [matkul, setMatkul] = useState('Pengembangan Aplikasi Web');
  const [deadline, setDeadline] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!judul.trim() || !deadline) return;

    onAddTask({
      id: Date.now(),
      judul,
      matkul,
      deadline,
      selesai: false,
    });

    setJudul('');
    setDeadline('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h3>Tambah Tugas Baru</h3>
      <div className="form-group">
        <input
          type="text"
          placeholder="Nama tugas (misal: Buat Komponen React)"
          value={judul}
          onChange={(e) => setJudul(e.target.value)}
          required
        />
        <select value={matkul} onChange={(e) => setMatkul(e.target.value)}>
          <option value="Pengembangan Aplikasi Web">Pengembangan Aplikasi Web</option>
          <option value="Rekayasa Perangkat Lunak">Rekayasa Perangkat Lunak</option>
          <option value="Manajemen Proyek Perangkat Lunak">Manajemen Proyek Perangkat Lunak</option>
          <option value="Basis Data">Basis Data</option>
          <option value="Jaringan Komputer">Jaringan Komputer</option>
        </select>
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary">+ Tambah</button>
      </div>
    </form>
  );
}

export default TaskForm;