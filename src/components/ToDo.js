import { useState } from 'react';
 import styled from 'styled-components';
 const ToDo = () => {
  const [todos, setTodos] = useState([]); /*An array to store the list of to-do items.*/
  const [task, setTask] = useState(''); /*A string to store the current input value for a 
new to-do item.*/
  const addTodo = () => {
    if (task) {
      setTodos([...todos, { id: Date.now(), text: task }]); /*spread operator (...todos) to 
copy the existing to-do items into a new array and adds the new to-do item to the 
end of the array. */
      setTask(''); /*Resets the task state to an empty string after adding the new to
do item. */
    }
  };
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };
  return (
    <Container>
      <h2>To-Do List</h2>
      <Input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add a new task"
      />
      <Button onClick={addTodo}>Add Task</Button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text} <DeleteButton onClick={() => 
deleteTodo(todo.id)}>Delete</DeleteButton>
          </li>
        ))}
      </ul>
    </Container>
  );
 };
 const Container = styled.div`
  padding: 2rem;
 `;
 const Input = styled.input`
  padding: 0.5rem;
  margin-right: 0.5rem;
 `;
 const Button = styled.button`
  padding: 0.5rem 1rem;
  background: #333;
  color: #fff;
  border: none;
  cursor: pointer;
 `;
 const DeleteButton = styled.button`
  padding: 0.2rem 0.5rem;
  background: red;
  color: #fff;
  border: none;
  cursor: pointer;
  margin-left: 1rem;
 `;
 export default ToDo;