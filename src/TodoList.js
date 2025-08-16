   
    import React from 'react';
    import TodoItem from './TodoItem';

    function TodoList({ todos, deleteTask, toggleCompleted }) {
      return (
        <ul className="todo-list">
          {todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              deleteTask={deleteTask}
              toggleCompleted={toggleCompleted}
            />
          ))}
        </ul>
      );
    }

    export default TodoList;