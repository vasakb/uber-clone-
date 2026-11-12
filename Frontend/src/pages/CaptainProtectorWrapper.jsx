import React from 'react'
import { useNavigate,Navigate } from 'react-router-dom';

const CaptainProtectorWrapper = ({children}) => {

  const token = localStorage.getItem('token');

  if(!token){
    //the captain is logged out therefore navigate the captain back to the login page 
    return <Navigate to="/captain_login" replace />;
  }

  return (
    children
  )
}

export default CaptainProtectorWrapper