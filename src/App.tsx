import TodoForm from "./components/TodoForm";
import TodoHeader from "./components/TodoHeader"
import TodoList from "./components/TodoList";
import { TodoContainer } from "./components/TodoContainer";
import { useTodo } from "./hooks/useTodo";

function App() {

  // pra pegar os dados e funções do hook, podemos usar a desestruturação, porque o hook retorna um objeto com esses dados e funções.
  const { 
    addTodo, 
    toggleTodoCompleted, 
    filteredTodos, 
    clearCompleted, 
    setFilter, 
    filter,
    removeTodo
  } = useTodo();

  return (
    <TodoContainer>
      <TodoHeader></TodoHeader>

      <TodoForm addTodo={addTodo}></TodoForm>

      <TodoList
        todoList={filteredTodos}
        toggleTodoCompleted={toggleTodoCompleted}
        setFilter={setFilter}
        filter={filter}
        clearCompleted={clearCompleted}
        removeTodo={removeTodo}
      ></TodoList>
    </TodoContainer>
  )
}

export default App;