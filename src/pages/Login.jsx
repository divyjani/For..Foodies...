import React from 'react'
import { useForm } from 'react-hook-form'

const Login=()=>{

const {register,handleSubmit}=useForm();
const onSubmit=(data)=>{
    console.log(data);
}
return(
<>
<div className='max-w-full h-screen '>
    <div className='absolute top-10 right-14   rounded-lg border-[1px] border-gray-200 flex-col items-center justify-center px-8 py-6 italic'>
    <h1 className='font-semibold text-2xl text-center'> Login</h1>
<form  className ="flex flex-col items-center justify-center p-6 gap-6 "onSubmit={handleSubmit(onSubmit)}>
<input placeholder="Enter Your Name" className='px-8 py-2 rounded-sm border-1 border-gray-300' type='text' {...register("name",{required:"Name is Required",maxLength:{value:"7",message:"Name is above length"}})}/>
<input  placeholder="Enter Password" className='px-8 py-2 rounded-sm border-1 border-gray-300' type='text' {...register("password",{required:"Password is Required",minLength:"Minlength is 3",maxLength:{value:"8",message:"Name is above length"}})}/>
<button className='my-2 cursor-pointer px-8 py-3 bg-blue-400 text-white font-semibold rounded-lg hover:bg-blue-600 ' type="submit">Login</button>
</form>
</div>
</div>

</>

)
    

}

export default Login;