import { useState } from "react";
import { ThemeContext, type ThemeName } from "./ThemeContext";

// Usamos interface porque geralmente props são interfaces
interface ThemeProviderProps {
    children: React.ReactNode;
}

// Criando o provider | Ele é responsável por fornecer o valor do contexto para os componentes filhos
export const ThemeProvider = ({ children }: ThemeProviderProps) => {
    const [theme, setTheme] = useState<ThemeName>("dark");
    
    const toggleTheme = () => {
        // se o valor anterior for igual a "dark", então ele vai mudar para "light"
        // Senão, ele vai mudar para "dark"
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    };
    
    return (
        // O valor do contexto é um objeto que contém o tema atual e a função para alternar o tema
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

// O provider é um componente que envolve os componentes filhos e fornece o valor do contexto para eles. Ele é usado para compartilhar dados entre componentes sem precisar passar props manualmente em cada nível da árvore de componentes.