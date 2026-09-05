import React, { useState } from 'react'
import axios from 'axios'

function Add() {
    const [user,setuser]=useState({
        username:"",
        password:""
    });
    function saveuser(){
        axios.post("https://user-1-l08t.onrender.com/add-user",user)
    .then(res=>{
        alert(res.data);
    }) 
    }
   


  return (
   <>
   <div className="container-fluid w-full p-2">
    <div className="container w-1/2 bg-blue-500 rounded p-2 mx-auto text-white font-bold">
        <h1 className='text-xl my-3'>Add User</h1>
        <hr className='my-2' />
        <label htmlFor="" className='block'>Username</label>
        <input type="text" name="" onChange={(e)=>setuser({...user,username:e.target.value})} id="" className='p-2 bg-white/50 rounded w-[80%] my-2 border border-white/20 block  focus:outline-white' />
        <label htmlFor="" className='block'>Password</label>
        <input type="password" name="" onChange={(e)=>setuser({...user,password:e.target.value})} id="" className='p-2 bg-white/50 rounded w-[80%] my-2 border border-white/20 block  focus:outline-white' />
       
        <div className="flex py-2 justify-end w-[80%] px-2"> <button onClick={()=>saveuser()} className='bg-white p-2 rounded px-3 cursor-pointer text-blue-500 '>Save</button></div>
    </div>
   </div>
   </>
  )

}

export default Add
