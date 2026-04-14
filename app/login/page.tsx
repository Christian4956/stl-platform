'use client' 
import { useState } from 'react' 
import { supabase } from '../lib/supabase'
export default function LoginPage() { 
const [email, setEmail] = useState('') 
const [password, setPassword] = useState('') 
const [message, setMessage] = useState('') 
const [loading, setLoading] = useState(false)
async function handleLogin() { 
setLoading(true) 
const { error } = await supabase.auth.signInWithPassword({ email, password }) 
setLoading(false) 
if (error) setMessage('Fehler: ' + error.message) 
else window.location.href = '/'
}
return ( 
<div className="min-h-screen flex items-center justify-center bg-gray-50"> <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
<h1 className="text-2xl font-bold mb-6">Einloggen</h1>
<input type="email" placeholder="E-Mail" value={email} 
onChange={e => setEmail(e.target.value)} 
className="w-full border rounded-lg p-3 mb-3" />
<input type="password" placeholder="Passwort" value={password} 
onChange={e => setPassword(e.target.value)} 
className="w-full border rounded-lg p-3 mb-4" />
<button onClick={handleLogin} disabled={loading} 
className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold"> {loading ? 'Lädt...' : 'Einloggen'}
</button>
{message && <p className="mt-4 text-center text-sm">{message}</p>}
<p className="mt-4 text-center text-sm">
<a href="/register" className="text-blue-600">Konto erstellen</a>
{' | '}
<a href="/forgot" className="text-blue-600">Passwort vergessen</a>
</p>
</div>
</div>
)
}