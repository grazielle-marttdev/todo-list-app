import { useState } from "react";

// um hook é uma função que permite usar o estado e outras funcionalidades do React em componentes funcionais. Ele é uma forma de compartilhar lógica entre componentes sem precisar usar classes. O hook useTodo é um hook personalizado que gerencia a lógica de uma lista de tarefas (to-do list). Ele fornece funções para adicionar, remover, marcar como concluída e filtrar as tarefas, além de manter o estado da lista de tarefas e do filtro atual.

export interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

// O  nome do hook tem que começar com "use" para seguir a convenção do React

export const useTodo = () => {
    const [todoList, setTodoList] = useState<Todo[]>([]);
    const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

    const addTodo = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        // o formData é uma interface que representa os dados de um formulário HTML. Ele é usado para coletar os dados de um formulário e enviá-los para um servidor ou processá-los de alguma forma. O formData é criado a partir do evento de envio do formulário, e ele contém os dados dos campos do formulário.

        const formData = new FormData(event.currentTarget);
        const todoItem = formData.get("todo") as string; // pega o valor do campo de input com o nome "todo"    

        if (!todoItem.trim()) return; // não adiciona um item vazio

        // o prev em setTodoList() garante que os itens anteriores da lista de tarefas sejam mantidos, e o novo item seja adicionado ao final da lista. Sem o prev, a lista de tarefas seria substituída apenas pelo novo item, e os itens anteriores seriam perdidos.

        setTodoList(prev => [...prev, {
            id: Date.now(),
            text: todoItem,
            completed: false
        }])

        event.currentTarget.reset(); // limpa o campo de input após adicionar o item

        setFilter("all"); // Depois que a função addTodo é chamada, o filtro é definido como "all" para garantir que o novo item seja exibido na lista 
    };

    const toggleTodoCompleted = (id: number) => {
        const newTodoList = todoList.map(todo => {
            if (id === todo.id) {
                const completed = !todo.completed;

                return {
                    ...todo,
                    completed,
                }
            }

            return todo;
        })

        setTodoList(newTodoList);
    }

    const filteredTodos = todoList.filter(todo => {
        if (filter === "active") return !todo.completed;
        if (filter === "completed") return todo.completed;
        return true;
    });

    const clearCompleted = () => {
        setTodoList(prev => prev.filter(todo => !todo.completed));
    }
    
    const removeTodo = (id: number) => {
        setTodoList(prev => prev.filter(todo => todo.id !== id)); // atualiza a lista mantendo somente os itens cujo o id é diferente do que se deseja excluir
    }

    
    // usa chaves porque agora vamos retornar um objeto, e não um JSX como antes.
    return {
        // ele não precisa saber como o estado é gerenciado, ele só precisa saber quais dados e funções estão disponíveis para ele usar.
        addTodo,
        toggleTodoCompleted,
        filteredTodos,
        clearCompleted,
        setFilter,
        filter,
        removeTodo
    }
}