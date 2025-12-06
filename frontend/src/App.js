import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/todos');
      setTodos(response.data);
    } catch (err) {
      console.error('Error fetching todos:', err);
      alert('Failed to load tasks. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleTodoAdded = (newTodo) => {
    setTodos([newTodo, ...todos]);
  };

  const handleTodoUpdated = (updatedTodo) => {
    setTodos(todos.map(todo => 
      todo._id === updatedTodo._id ? updatedTodo : todo
    ));
  };

  const handleTodoDeleted = (todoId) => {
    setTodos(todos.filter(todo => todo._id !== todoId));
  };

  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 My Todo App</h1>
        <p>{todos.length} total tasks • {completedCount} completed</p>
      </header>

      <main className="app-main">
        <TodoForm onTodoAdded={handleTodoAdded} />
        
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TodoList 
            todos={todos} 
            onUpdateTodo={handleTodoUpdated}
            onDeleteTodo={handleTodoDeleted}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Built with MERN Stack • {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;