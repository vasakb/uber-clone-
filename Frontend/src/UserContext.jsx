import React, { createContext, useState } from 'react'

export const UserDataContext=createContext();

const UserContext = ({children}) => {
    
    const [User, setUser] = useState({
        
        fullname:{
            firstname:'',
            lastname:''
        },
        email:''
    });
    
    return (
    <UserDataContext.Provider value={{ User, setUser }} >
        {children}
    </UserDataContext.Provider>
  )
}

export default UserContext