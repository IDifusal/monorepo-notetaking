import { Input } from '@/app/components/common/Input'
import { useState } from 'react'
export function Form({ isLogin, handleSubmit }: { isLogin: boolean, handleSubmit: (e: React.FormEvent<HTMLFormElement>, email: string, password: string) => void }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    return (
        <>
            <form className='mt-8 flex flex-col gap-4' onSubmit={(e) => handleSubmit(e, email, password)}>
                <Input type='email' placeholder='Email address' value={email} onChange={(e) => setEmail(e.target.value)} />
                <Input type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type='submit' className='mt-6 hover:bg-accent hover:text-white hover:shadow-lg border-2 border-accent text-accent rounded-2xl p-2'>{isLogin ? 'Login' : 'Signup'}</button>
            </form>
        </>
    )
}

export default Form