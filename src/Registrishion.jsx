import React, { useState } from 'react'
import Header from './Header'
import './input.css'

const Registrishion = () => {
    const[errors, setErrors] = useState(null)
    const navigate = useNavigate()
    const [formData, setformData] = useState({
        username:'',
        emall: '',
        password: ''
    })
    const handeleInputChange = (e)=>{
        const{name, value} = e.target
        setformData({...formData,[name]:value})
    }

    const handeleInputSumbit = async(e)=>{
        e.preventDefault()
        try{
            const response = await fetch('/',{
                method:'POST',
                headers:{
                    'Conternt-Type':'applicatio/json'
                },
                body:JSON.stringify({
                    username:formData.username,
                    emall:formData.emall,
                    password:formData.password,
                })
                    
                
            })
            if(!response.ok){
                const data = await response.json
                throw new Error(data.errors)
            }else{
                const data = await response.json
                localStorage.setItem('token',data.token)
                navigate('/login')
            }
        }
        catch(error){
            setErrors(error.massge)
        }
    }
  return (
    <div>
        <Header></Header>
        <section className='bg-black flex justify-center p10'>
            <h2 className="text-white p-5 text-4x1">Регистрация</h2>
            <section className="bg-black flex justify-center">
                <form action="form" className='p-10 bg-blue-300 flex flex-col gap-5 rounded-[20px]' 
                onSubmit={handeleInputSumbit}/>
                <input  type='text'
                name='username'
                className='text-black w-[300px] h-[50px] rounded-[30px] p-4'
                placeholder='никнем'
                onChange={handeleInputChange}
                value={formData.username}/>
                <input  type='text'
                name='emall'
                className='text-black w-[300px] h-[50px] rounded-[30px] p-4'
                placeholder='emall'
                onChange={handeleInputChange}
                value={formData.emall}/>
                <input  type='text'
                name='password'
                className='text-black w-[300px] h-[50px] rounded-[30px] p-4'
                placeholder='пароль'
                onChange={handeleInputChange}
                value={formData.password}/>
            </section>
        </section>

    </div>
  )
}

export default Registrishion