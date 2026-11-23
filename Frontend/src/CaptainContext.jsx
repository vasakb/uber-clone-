import React, { createContext, useState } from 'react';

export const CaptainDataContext=createContext();

const CaptainContext = ({children}) => {

  const [Captain, setCaptain] = useState({
    fullname:{
        firstname:'',
        lastname:''
    },
    email:'',
    password:'',
    phonenum:'',
    vehiclecolor:'',
    platenumber:'',
    vehiclecapacity:'',
    vehicletype:''

  })

  return (
    <CaptainDataContext.Provider value={{Captain,setCaptain}}>
        {children}
    </CaptainDataContext.Provider>
    
  )
}

export default CaptainContext