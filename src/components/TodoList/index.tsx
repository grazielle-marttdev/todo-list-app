import { useContext } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";
import { themeConfig } from "../../contexts/theme";
import type { Todo } from "../../hooks/useTodo";
import IconCheck from '/images/icon-check.svg'

interface TodoListProps {
    todoList: Todo[];
    toggleTodoCompleted: (id: number) => void;
    setFilter: (filter: "all" | "active" | "completed") => void;
    filter: "all" | "active" | "completed";
    clearCompleted: () => void;
    removeTodo: (id: number) => void;
}

const TodoList = ({ todoList, toggleTodoCompleted, setFilter, filter, clearCompleted, removeTodo }: TodoListProps) => {
    const { theme } = useContext(ThemeContext);

    return (
        <>
            <div className={`${themeConfig[theme].todo.backgroundColor} rounded-md`}>
                <ul>
                    {todoList.map((todo) => (
                        <li 
                            className={`p-6 border-b ${themeConfig[theme].todo.borderColor} flex justify-between`} 
                            key={todo.id}
                            >
                            <div className="flex items-center gap-4">
                                <span className="flex items-center w-6 h-6 rounded-full hover:bg-[linear-gradient(to_right,hsl(192,100%,67%),hsl(280,87%,65%)))] hover:p-[1px]">
                                    <button
                                        onClick={() => toggleTodoCompleted(todo.id)}
                                        aria-label="Marcar tarefa como concluída"
                                        type="button"
                                        className={`self-center w-full h-full border ${themeConfig[theme].todo.borderColor} rounded-full cursor-pointer ${themeConfig[theme].todo.backgroundColor} ${todo.completed ? 'bg-[linear-gradient(to_right,hsl(192,100%,67%),hsl(280,87%,65%)))]' : ''}`}
                                    >
                                        {todo.completed && (
                                            <img src={IconCheck} alt="Ícone de marcado" className="w-2 h-2 m-auto" />
                                        )}
                                    </button>
                                </span>

                                <p className={`${themeConfig[theme].todo.textColor} ${todo.completed ? "line-through opacity-50" : ""}`}>
                                    {todo.text}
                                </p>
                            </div>

                            <button 
                                onClick={() => removeTodo(todo.id)}
                                className={`cursor-pointer ${themeConfig[theme].todo.textColor} ${theme === "dark"
                                    ? "hover:text-[var(--dark-purple-100-hover)]"
                                    : "hover:text-[var(--light-navy-850)]"
                                }`}
                                aria-label="Remover tarefa"
                                type="button"
                            >
                                X
                            </button>
                        </li>
                    ))}
                </ul>

                <div className={`text-sm flex justify-between p-4 ${themeConfig[theme].layout.textColor}`}>

                    <p>{todoList.length} items total</p>

                    <div className="hidden sm:flex gap-4">
                        <button
                            onClick={() => setFilter("all")}
                            className={`${filter === "all" ? 'text-[var(--bright-blue)]' : ''} cursor-pointer 
                                ${theme === "dark"
                                    ? "hover:text-[var(--dark-purple-100-hover)]"
                                    : "hover:text-[var(--light-navy-850)]"
                                }`}
                            aria-label="Exibir todas as tarefas"
                            type="button"
                        >
                            All
                        </button>
                        <button
                            onClick={() => setFilter("active")}
                            className={`${filter === "active" ? 'text-[var(--bright-blue)]' : ''} cursor-pointer ${theme === "dark"
                                ? "hover:text-[var(--dark-purple-100-hover)]"
                                : "hover:text-[var(--light-navy-850)]"
                                }`}
                            aria-label="Exibir tarefas ativas"
                            type="button"
                        >
                            Active
                        </button>
                        <button
                            onClick={() => setFilter("completed")}
                            className={`${filter === "completed" ? 'text-[var(--bright-blue)]' : ''}  cursor-pointer ${theme === "dark"
                                ? "hover:text-[var(--dark-purple-100-hover)]"
                                : "hover:text-[var(--light-navy-850)]"
                                }`}
                            aria-label="Exibir tarefas concluídas"
                            type="button"
                        >
                            Completed
                        </button>
                    </div>

                    <button 
                        onClick={clearCompleted}
                        className={`cursor-pointer ${theme === "dark"
                        ? "hover:text-[var(--dark-purple-100-hover)]"
                        : "hover:text-[var(--light-navy-850)]"
                        }`}
                        aria-label="Limpar tarefas concluídas"
                        type="button"
                    >
                        Clear Completed
                    </button>
                </div>
            </div>

            <div className={`${themeConfig[theme].todo.backgroundColor} ${themeConfig[theme].layout.textColor} flex justify-center gap-5 py-4 rounded-md mt-4 sm:hidden`}>
                <button
                    onClick={() => setFilter("all")}
                    className={`${filter === "all" ? 'text-[var(--bright-blue)]' : ''} cursor-pointer ${theme === "dark"
                        ? "hover:text-[var(--dark-purple-100-hover)]"
                        : "hover:text-[var(--light-navy-850)]"
                        }`}
                    aria-label="Exibir todas as tarefas"
                    type="button"
                >
                    All
                </button>
                <button
                    onClick={() => setFilter("active")}
                    className={`${filter === "active" ? 'text-[var(--bright-blue)]' : ''}  cursor-pointer ${theme === "dark"
                        ? "hover:text-[var(--dark-purple-100-hover)]"
                        : "hover:text-[var(--light-navy-850)]"
                        }`}
                    aria-label="Exibir tarefas ativas"
                    type="button"
                >
                    Active
                </button>
                <button
                    onClick={() => setFilter("completed")}
                    className={`${filter === "completed" ? 'text-[var(--bright-blue)]' : ''}  cursor-pointer ${theme === "dark"
                        ? "hover:text-[var(--dark-purple-100-hover)]"
                        : "hover:text-[var(--light-navy-850)]"
                        }`}
                    aria-label="Exibir tarefas concluídas"
                    type="button"
                >
                    Completed
                </button>
            </div>
        </>
    )
}

export default TodoList;
