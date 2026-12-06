import React, {useState, createContext} from 'react'
export const dataContext = createContext(null);
import SuperheroForm from './SuperheroForm';
import { OTPGenerator } from './OTP generator';
export default function ContextProvider({children}){
    const [count, setcount] = useState(10);
    return(
        <dataContext.Provider value={{count,setcount}}>
            {children}
            {/* <OTPGenerator/> */}
        </dataContext.Provider>
    );
}