import { createContext, useState } from "react";

//step 2: define context type
type AppContextType= {
    theme:boolean;
    darkmode: (theme:boolean) => void
}

//step 1: create context
export const AppContext = createContext<AppContextType | null>(null)

//step 3: create provider for grouping which pages/components use it
export const AppProvider = ({children}: {children: React.ReactNode}) => {
    const [theme,setTheme] = useState(false)

const darkmode = () => {
    if(theme === false){
        return setTheme(true)        
    }
    else if (theme === true){
        return setTheme(false)
    }
    
}
    
    return <AppContext.Provider value={{theme,darkmode}}>
        {children}
        </AppContext.Provider>
    
}