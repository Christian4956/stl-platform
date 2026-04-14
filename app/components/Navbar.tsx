'use client' 
import { useEffect, useState } from 'react' 
import { supabase } from '../lib/supabase'
export default function Navbar() { 
const [user, setUser] = useState<any>(null)
useEffect(() => { 
supabase.auth.getUser().then(({ data }) => setUser(data.user))
supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null))
}, [])
async function logout() { 
await supabase.auth.signOut() 
window.location.href = '/'
}
return ( 
<nav className="bg-gray-900 text-white px-6 py-3 flex items-center justify-between"> <a href="/" className="text-xl font-bold text-blue-400">STL Plattform</a>
<div className="flex gap-4 items-center">
{user ? ( 
<>
<a href="/upload" className="hover:text-blue-400">Hochladen</a>
<span className="text-gray-400 text-sm">{user.email}</span>
<button onClick={logout} className="text-red-400 hover:text-red-300">
Ausloggen 
</button>
</>
) : ( 
<>
<a href="/login" className="hover:text-blue-400">Login</a>
<a href="/register" className="bg-blue-600 px-4 py-1 rounded hover:bg-blue-500"> Registrieren 
</a>
</>
)}
</div>
</nav>
)
}