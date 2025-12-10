'use client'
import { useState } from 'react';
import Image from 'next/image';
import { GoogleButton } from '@/components/GoogleButton';
import { Form } from '../components/Form';
export const Login = () => {

    const [isLogin, setIsLogin] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsLogin(true);
    }

    return (
        <div className='flex flex-col items-center justify-center h-screen'>
            <Image 
                src={isLogin ? '/login-image.png' : '/signup-image.png'} 
                alt='login' 
                width={1000} 
                height={1000}
                className='w-40 h-40'
            />
            <h1 className='text-5xl font-bold'> {!isLogin ? 'Yay, New Friend!' : 'Yay, You\'re Back!'} </h1>
            <Form isLogin={isLogin} handleSubmit={handleSubmit} />
            <GoogleButton />
            <button onClick={() => setIsLogin(!isLogin)} className='pointer-cursor mt-3 text-accent decoration-1 underline'> {!isLogin ? 'Oops! I\'ve never been here before' : 'We\'re already friends!'} </button>
        </div>
    )
}

export default Login