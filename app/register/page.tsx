'use client' 
import { useState } from 'react' 
import { supabase } from '../lib/supabase'
export default function RegisterPage() { 
const [username, setUsername] = useState('') 
const [email, setEmail] = useState('') 
const [password, setPassword] = useState('') 
const [message, setMessage] = useState('') 
const [loading, setLoading] = useState(false)
async function handleRegister() { 
if (!username || !email || !password) { 
setMessage('Bitte alle Felder ausfüllen'); return 
} 
setLoading(true) 
const { error } = await supabase.auth.signUp({ 
email, 
password, 
options: { data: { username } }
}) 
setLoading(false) 
if (error) setMessage('Fehler: ' + error.message) 
else setMessage('Fast fertig! Bitte bestätige deine E-Mail.') }
return ( 
<div className="min-h-screen flex items-center justify-center bg-gray-50"> <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
<h1 className="text-2xl font-bold mb-6">Registrieren</h1>
<input 
placeholder="Username" 
value={username} 
onChange={e => setUsername(e.target.value)} 
className="w-full border rounded-lg p-3 mb-3"
/>
<input 
type="email" 
placeholder="E-Mail" 
value={email} 
onChange={e => setEmail(e.target.value)} 
className="w-full border rounded-lg p-3 mb-3"
/>
<input 
type="password" 
placeholder="Passwort (min. 8 Zeichen)" 
value={password} 
onChange={e => setPassword(e.target.value)} 
className="w-full border rounded-lg p-3 mb-4"
/>
<button 
onClick={handleRegister} 
disabled={loading} 
className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold"
>
{loading ? 'Lädt...' : 'Konto erstellen'}
</button>
{message && <p className="mt-4 text-center text-sm">{message}</p>}
<p className="mt-4 text-center text-sm">
Schon ein Konto? <a href="/login" className="text-blue-600">Einloggen</a> </p>
</div>
</div>
)
}