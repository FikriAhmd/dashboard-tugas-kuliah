import React, { useState } from 'react';

function TaskItem({ task, onToggleStatus, onDeleteTask }) {
  const [showDetail, setShowDetail] = useState(false);

  return (
    <div className={`task-item ${task.selesai ? 'completed' : ''}`}>
      <div className="task-main">
        <div className="task-info">
          <span className="matkul-tag">{task.matkul}</span>
          <h4>{task.judul}</h4>
          <small>Deadline: {task.deadline}</small>
        </div>

        <div className="task-actions">
          <button
            className="btn-info"
            onClick={() => setShowDetail(!showDetail)}
          >
            {showDetail ? 'Tutup Detail' : 'Detail'}
          </button>
          <button
            className={task.selesai ? 'btn-warning' : 'btn-success'}
            onClick={() => onToggleStatus(task.id)}
          >
            {task.selesai ? 'Batal Selesai' : 'Selesai'}
          </button>
          <button
            className="btn-danger"
            onClick={() => onDeleteTask(task.id)}
          >
            Hapus
          </button>
        </div>
      </div>

      {/* Conditional Rendering untuk detail informasi tugas */}
      {showDetail && (
        <div className="task-detail">
          <p><strong>ID Tugas:</strong> #{task.id}</p>
          <p><strong>Status Pengerjaan:</strong> {task.selesai ? 'Sudah dikumpulkan/selesai' : 'Masih dalam progres'}</p>
        </div>
      )}
    </div>
  );
}

export default TaskItem;