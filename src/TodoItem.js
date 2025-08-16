  
    import React from 'react';

    function TodoItem({ todo, deleteTask, toggleCompleted }) {
      return (
        <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => toggleCompleted(todo.id)}
          />
          <span>{todo.text}</span>
          <button onClick={() => deleteTask(todo.id)}>Delete</button>
        </li>
      );
    }

    export default TodoItem;