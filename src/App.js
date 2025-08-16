  import React, { useState } from 'react';
  import TodoForm from './TodoForm';
  import TodoList from './TodoList';
  import Navbar from './Navbar';
  import Footer from './Footer';
  import './App.css';

    function App() {
      const [todos, setTodos] = useState([]);

      const addTask = (taskText) => {
        const newTodo = { id: Date.now(), text: taskText, completed: false };
        setTodos([...todos, newTodo]);
      };

      const deleteTask = (id) => {
        setTodos(todos.filter(todo => todo.id !== id));
      };

      const toggleCompleted = (id) => {
        setTodos(
          todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          )
        );
      };

      return (
        <div className="App">
          <Navbar />
          
          <TodoForm addTask={addTask} />
          <TodoList todos={todos} deleteTask={deleteTask} toggleCompleted={toggleCompleted} />
          <Footer />
        </div>
      );
    }

    export default App;