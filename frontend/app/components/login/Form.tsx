import { Input } from '@/app/components/common/Input'
import { useState } from 'react'
export function Form({ isLogin, handleSubmit, errors }: { isLogin: boolean, handleSubmit: (e: React.FormEvent<HTMLFormElement>, email: string, password: string) => void, errors: Record<string, string[]> }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    return (
        <>
            <form className='mt-8 flex flex-col gap-4' onSubmit={(e) => handleSubmit(e, email, password)}>
                <div className='flex flex-col'>
                    <Input type='email' placeholder='Email address' value={email} onChange={(e) => setEmail(e.target.value)} />
                    {errors.email && errors.email.length > 0 && (
                        <div className='mt-1 text-red-500 text-sm'>
                            {errors.email.map((error, index) => (
                                <div key={index}>{error}</div>
                            ))}
                        </div>
                    )}
                </div>
                <div className='flex flex-col'>
                    <Input type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                    {errors.password && errors.password.length > 0 && (
                        <div className='mt-1 text-red-500 text-sm'>
                            {errors.password.map((error, index) => (
                                <div key={index}>{error}</div>
                            ))}
                        </div>
                    )}
                </div>
                <button type='submit' className='mt-6 hover:bg-accent hover:text-white hover:shadow-lg border-2 border-accent text-accent rounded-2xl p-2'>{isLogin ? 'Login' : 'Signup'}</button>
            </form>
        </>
    )
}

export default Form