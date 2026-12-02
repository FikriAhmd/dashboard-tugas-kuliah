import React, { useState } from 'react';
import Navbar from './components/Navbar';
import StatsCard from './components/StatsCard';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskItem from './components/TaskItem';
import './App.css';

function App() {
  // State utama untuk daftar tugas
  const [tasks, setTasks] = useState([
    {
      id: 1,
      judul: 'Component-Based UI Development with React',
      matkul: 'Pengembangan Aplikasi Web',
      deadline: '2026-12-09',
      selesai: false,
    },
    {
      id: 2,
      judul: 'Perancangan Use Case & Sequence Diagram',
      matkul: 'Rekayasa Perangkat Lunak',
      deadline: '2026-12-05',
      selesai: true,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('semua');

  // Fitur 1: Menambahkan data
  const addTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  // Fitur 2: Mengubah status data
  const toggleTaskStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, selesai: !task.selesai } : task
      )
    );
  };

  // Fitur 3: Menghapus data
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Fitur 4: Mencari dan memfilter data
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.matkul.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      filterStatus === 'semua'
        ? true
        : filterStatus === 'selesai'
        ? task.selesai
        : !task.selesai;
    return matchesSearch && matchesStatus;
  });

  // Perhitungan statistik untuk reusable component StatsCard
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.selesai).length;
  const pendingTasks = totalTasks - completedTasks;

  return (
    <div className="app-container">
      {/* Ganti NIM di bawah dengan NIM asli kamu */}
      <Navbar
        nama="Fikri Ahmad Ramdani"
        nim="1247050003"
        jurusan="Teknik Informatika - UIN SGD Bandung"
      />

      <main className="main-content">
        {/* Penggunaan Reusable Component StatsCard */}
        <section className="stats-grid">
          <StatsCard title="Total Tugas" count={totalTasks} colorClass="card-blue" />
          <StatsCard title="Selesai" count={completedTasks} colorClass="card-green" />
          <StatsCard title="Belum Selesai" count={pendingTasks} colorClass="card-orange" />
        </section>

        <TaskForm onAddTask={addTask} />

        <FilterBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
        />

        <section className="task-list">
          {/* Conditional Rendering: Jika tugas kosong vs ada */}
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <p>Tidak ada tugas yang ditemukan.</p>
            </div>
          ) : (
            /* List Rendering menggunakan map() dan key */
            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleStatus={toggleTaskStatus}
                onDeleteTask={deleteTask}
              />
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;