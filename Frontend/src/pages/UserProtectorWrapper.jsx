import React,{useState,useContext, useEffect} from 'react'
import { Link, Navigate, useNavigate} from 'react-router-dom';
import axios from 'axios'
import { UserDataContext } from '../UserContext'


const UserProtectorWrapper = ({children}) => {
  
    const {User,setUser}=useContext(UserDataContext);
    const token =localStorage.getItem("token");
    const navigate =useNavigate();
    
    if(!token){
        //then the user has logged out therefore the user should be redirected to the login page 
        return <Navigate to="/login" replace />;
    }

    return (
        children
    )
}

export default UserProtectorWrapper