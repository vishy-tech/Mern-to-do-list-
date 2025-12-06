import React, { useState } from 'react';
import axios from 'axios';

const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [loading, setLoading] = useState(false);

  const handleToggleComplete = async () => {
    setLoading(true);
    try {
      const response = await axios.put(`http://localhost:5000/api/todos/${todo._id}`, {
        completed: !todo.completed
      });
      onUpdate(response.data);
    } catch (err) {
      console.error('Error updating todo:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async () => {
    if (!editText.trim()) return;
    
    setLoading(true);
    try {
      const response = await axios.put(`http://localhost:5000/api/todos/${todo._id}`, {
        text: editText.trim()
      });
      onUpdate(response.data);
      setIsEditing(false);
    } catch (err) {
      console.error('Error editing todo:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    setLoading(true);
    try {
      await axios.delete(`http://localhost:5000/api/todos/${todo._id}`);
      onDelete(todo._id);
    } catch (err) {
      console.error('Error deleting todo:', err);
      alert('Failed to delete todo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggleComplete}
          disabled={loading}
          className="todo-checkbox"
        />
        
        {isEditing ? (
          <div className="edit-form">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="edit-input"
              disabled={loading}
            />
            <button onClick={handleEdit} disabled={loading} className="save-btn">
              Save
            </button>
            <button onClick={() => setIsEditing(false)} disabled={loading} className="cancel-btn">
              Cancel
            </button>
          </div>
        ) : (
          <>
            <span className="todo-text">{todo.text}</span>
            <div className="todo-actions">
              <button 
                onClick={() => setIsEditing(true)} 
                disabled={loading}
                className="edit-btn"
              >
                Edit
              </button>
              <button 
                onClick={handleDelete} 
                disabled={loading}
                className="delete-btn"
              >
                Delete
              </button>
            </div>
          </>
        )}
      </div>
      {loading && <div className="loading-indicator">Loading...</div>}
    </div>
  );
};

export default TodoItem;