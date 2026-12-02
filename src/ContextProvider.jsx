import React, {useState, createContext} from 'react'
const dataContext = createContext();

function ContextProvider({children}){
    const [count, setcount] = useState(0);
    return(
        <dataContext.Provider value={{count,setcount}}>
            {children}
        </dataContext.Provider>
    );
}
export {dataContext, ContextProvider}