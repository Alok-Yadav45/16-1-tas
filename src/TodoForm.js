
    import React, { useState } from 'react';

    function TodoForm({ addTask }) {
      const [todoText, setTodoText] = useState('');

      const handleSubmit = (e) => {
        e.preventDefault();
        if (todoText.trim()) {
          addTask(todoText);
          setTodoText('');
        }
      };

      return (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Add a new todo..."
            value={todoText}
            onChange={(e) => setTodoText(e.target.value)}
          />
          <button type="submit">Add Todo</button>
        </form>
      );
    }

    export default TodoForm;