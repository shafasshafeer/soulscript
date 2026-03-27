import React, { createContext, useState } from 'react'

export const addContext = createContext({})

export const editContext = createContext({})

export const profileContext = createContext({})

export const loginContext =createContext(false)


function ContextShare({ children }) {

  const [addResponse, setAddResponse] = useState({})

  const [editResponse, setEditResponse] = useState({})

  const [profileResponse, setProfileResponse] = useState({})

  const [loginResponse,setLoginResponse]=useState(() => {
        return !!sessionStorage.getItem("token");
    });

  return (

    <addContext.Provider value={{ addResponse, setAddResponse }}>

      <editContext.Provider value={{ editResponse, setEditResponse }}>

        <profileContext.Provider value={{ profileResponse, setProfileResponse }}>

      <loginContext.Provider value={{loginResponse,setLoginResponse}}>   
        
         {children}

      </loginContext.Provider>

        </profileContext.Provider>

      </editContext.Provider>

    </addContext.Provider>

  )

}









export default ContextShare