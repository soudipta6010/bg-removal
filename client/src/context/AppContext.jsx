import { useAuth } from "@clerk/react";
import { createContext, useState } from "react";
import axios from "axios";


export const AppContext = createContext()

const AppContextProvider = (props) =>{

    const [credits, setCredits] = useState(false)

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const {getToken} = useAuth()

    const loadCreditsData = async () =>{
        try {
            
            const token = await getToken()
            const {data} = await axios.get(`${backendUrl}/api/user/credits`, {headers:{token}})
            if(data.success){
                setCredits(data.credits)
            }

        } catch (error) {
            console.log(error);
        }
    }

    const value ={

    }

    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider;

