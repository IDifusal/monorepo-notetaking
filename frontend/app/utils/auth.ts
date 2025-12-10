import { cookies } from 'next/headers';

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
}

export async function checkAuth(): Promise<User | null> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get('access_token')?.value;
    
    if (!accessToken) {
      return null;
    }

    const response = await fetch(`${apiUrl}/auth/me/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`,
      },
      cache: 'no-store',
    });

    if (response.ok) {
      const user = await response.json();
      return user;
    }
    
    return null;
  } catch (error) {
    return null;
  }
}
