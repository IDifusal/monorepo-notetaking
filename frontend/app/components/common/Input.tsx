import React, { useState } from 'react'
import Image from 'next/image'
export function Input({ type, placeholder, value, onChange }: { type: string, placeholder: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <>
    <div className='relative'>
    <input type={type === 'password' && showPassword ? 'text' : type} placeholder={placeholder} className='w-100 border border-accent rounded-md p-2' value={value} onChange={onChange} />

    {type === 'password' && <button type='button' className='absolute right-2 top-1/2 transform -translate-y-1/2 text-accent' onClick={() => setShowPassword(!showPassword)}>
    
    <Image onClick={() => setShowPassword(!showPassword)} src='/password-icon.svg' alt='password-icon' width={16} height={16} />

    </button>}
    </div>
    </>
  )
}

