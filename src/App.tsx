import React,{useState} from "react";
interface todo{
  name: string;
}

function App(){

const [todos, setTodos] = useState<todo[]>([]);
const [todo, setnewTodo] = useState("");

const addTodo = () => {
  if(todo.trim() === "") return;
  const newtodo: todo = { name: todo.trim() };
  setTodos([...todos, newtodo]);
  setnewTodo("");

};

const deleteTodo =(nametododelete: string) => {
  setTodos(todos.filter(item => item.name !== nametododelete));
};

return(
  <div >
      <h2>Todo App</h2>

      <input
        type="text"
        value={todo}
        placeholder="Enter todo..."
        onChange={(e) => setnewTodo(e.target.value)}
      
      />

      <button onClick={addTodo} >
        Add
      </button>

      <ul >
        {todos.map((item, index) => (
          <li key={index}>{item.name}
          
        <button onClick={()=> deleteTodo(item.name)}>
          Delete
        </button>
        </li>
        ))}
        
      </ul>

<p>Total todos: {todos.length}</p>
      </div>
);
}
export default App;
