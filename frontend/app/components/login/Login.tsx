'use client'
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { GoogleButton } from '../common/GoogleButton';
import { Form } from './Form';

export const Login = () => {

    const [isLogin, setIsLogin] = useState(false);
    const [errors, setErrors] = useState<Record<string, string[]>>({});
    const router = useRouter();
    const ApiUrl = process.env.NEXT_PUBLIC_API_URL;

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, email: string, password: string) => {
        e.preventDefault();
        setErrors({});
        const response = await fetch(`${isLogin ? `${ApiUrl}/auth/login/` : `${ApiUrl}/auth/register/`}`, {
            method: 'POST',
            credentials: 'include',
            body: JSON.stringify({ email, password }),
            headers: {
                'Content-Type': 'application/json',
            },
        });
        if (response.ok) {
            router.push('/dashboard');
        } else {
            const errorData = await response.json().catch(() => ({}));
            if (errorData && typeof errorData === 'object') {
                setErrors(errorData);
            }
        }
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
            <Form isLogin={isLogin} handleSubmit={handleSubmit} errors={errors} />
            <GoogleButton />
            <button onClick={() => setIsLogin(!isLogin)} className='pointer-cursor mt-3 text-accent decoration-1 underline'> {isLogin ? 'Oops! I\'ve never been here before' : 'We\'re already friends!'} </button>
        </div>
    )
}

export default Login
