import { createContext, useState } from "react";

//step 2: define context type
type AppContextType= {
    theme:Boolean
    setTheme: (theme:Boolean) => void
}

//step 1: create context
export const AppContext = createContext<AppContextType | null>(null)

//step 3: create provider for grouping which pages/components use it
export const AppProvider = ({children}: {children: React.ReactNode}) => {
    const [theme,setTheme] = useState(false)

    return <AppContext.Provider value={{theme,setTheme}}>
        {children}
        </AppContext.Provider>
    
}