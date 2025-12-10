'use client'

export async function logout(): Promise<void> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  
  try {
    await fetch(`${apiUrl}/auth/logout/`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error during logout:', error);
  }

  document.cookie = 'access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  document.cookie = 'refresh_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  
  window.location.href = '/';
}
