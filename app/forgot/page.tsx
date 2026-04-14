'use client' 
import { useState } from 'react' 
import { supabase } from '../lib/supabase'
export default function ForgotPage() { 
const [email, setEmail] = useState('') 
const [msg, setMsg] = useState('')
async function handleReset() { 
const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/reset', 
}) 
if (error) setMsg('Fehler: ' + error.message) 
else setMsg('E-Mail gesendet! Prüfe deinen Posteingang.')
}
return ( 
<div className="min-h-screen flex items-center justify-center"> <div className="bg-white p-8 rounded-xl shadow-md w-96">
<h1 className="text-2xl font-bold mb-6">Passwort vergessen</h1>
<input type="email" placeholder="Deine E-Mail" value={email} onChange={e => setEmail(e.target.value)} className="w-full border rounded-lg p-3 mb-4" />
<button onClick={handleReset} 
className="w-full bg-blue-600 text-white p-3 rounded-lg"> Reset-Link senden 
</button>
{msg && <p className="mt-4 text-sm text-center">{msg}</p>} </div>
</div>
)
}