import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'

function App() {
  // const [todos,setTodos] = useState([]); //state  1st of array for multiple todos
  const [todos, setTodos] = useState(() => {
  const savedTodos = localStorage.getItem("todos");
  return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [todoInput, setTodoInput] = useState([""]);//state 2nd handle todo input box



  useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);


  function addTodo()
  {
    //logic
    // setTodos([...todos,todoInput]);
    // console.log(todos);
    const todoObje = {
      todotitle: todoInput,
      isCompleted: false,
      id: Date.now(),
    };
    
    const newArr= [...todos,todoObje];
    setTodos(newArr);

  }
  

  function deleteTodo(id){
  
    const filterArray = todos.filter((todos) =>{

      if(todos.id == id){
        return false;
      }
      else{
        return true;
      }
    })
    setTodos(filterArray);

  }


  function MarkTodo(id){
    let newArrayUpdate = todos.map((todo)=>{
      if(todo.id == id){
        todo.isCompleted = !(todo.isCompleted);
      }

      return todo;
    });
    setTodos(newArrayUpdate);

  }
  


  return(
    <div>
      <h1>Todo Tracker</h1>
      <div className="todo-input">
      <input className="input-inner" onChange={(e) =>setTodoInput(e.target.value)} value={todoInput} type='text' placeholder='Enter todo'/>
      <button onClick={addTodo} >Add Todo</button>
      </div>


      <div className="todo-wrapped">
        {todos.map((todo) => {
          return(
            <div key={todo.id}>
              <p>{todo.todotitle}</p>
              {todo.isCompleted ? <p>Completed ✔️</p> : <p>Incompleted</p>}

              <button onClick={() => deleteTodo(todo.id)}>Delete</button>
              <button onClick={()=> MarkTodo(todo.id)}>Mark as complete</button>
            </div>
          );
        })}

        
      </div>
    </div>
  );
  
}

export default App
