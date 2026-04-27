import { createContext } from "react";

export type ThemeName = "light" | "dark";

// Define a estrutura do contexto, incluindo o tipo do tema e a função para alternar o tema
interface ThemeContextType {
    theme: ThemeName;
    toggleTheme: () => void; // void porque é uma função que não retorna nada
}

export const ThemeContext = createContext<ThemeContextType>({theme: "dark", toggleTheme: () => {}});