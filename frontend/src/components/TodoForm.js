import React, { useState } from 'react';
import axios from 'axios';

const TodoForm = ({ onTodoAdded }) => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/todos', {
        text: text.trim()
      });
      onTodoAdded(response.data);
      setText('');
    } catch (err) {
      console.error('Error adding todo:', err);
      alert('Failed to add todo. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className="todo-input"
        disabled={loading}
      />
      <button 
        type="submit" 
        className="add-btn"
        disabled={loading || !text.trim()}
      >
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
};

export default TodoForm;