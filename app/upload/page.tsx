'use client' 
import { useState } from 'react' 
import { supabase } from '../lib/supabase'
const CATEGORIES = ['Vasen','Werkzeug','Dekor','Haushalt','Spielzeug','Kunst','Technik','Sonstiges']
export default function UploadPage() { 
const [title, setTitle] = useState('') 
const [description, setDescription] = useState('') 
const [category, setCategory] = useState('Vasen') 
const [tags, setTags] = useState('') 
const [stlFile, setStlFile] = useState<File | null>(null) 
const [thumbFile, setThumbFile] = useState<File | null>(null) 
const [loading, setLoading] = useState(false) 
const [message, setMessage] = useState('')
async function handleUpload() { 
if (!title || !stlFile || !thumbFile) { 
setMessage('Titel, STL-Datei und Vorschaubild sind Pflicht!'); return 
}
// Nur erlaubte Dateitypen 
const allowed = ['stl','3mf','obj'] 
const ext = stlFile.name.split('.').pop()?.toLowerCase() 
if (!allowed.includes(ext || '')) { 
setMessage('Nur STL, 3MF und OBJ erlaubt!'); return 
}
// Max 50 MB 
if (stlFile.size > 50 * 1024 * 1024) { 
setMessage('Datei zu groß! Maximum 50 MB.'); return 
} 
setLoading(true) 
try { 
const { data: { user } } = await supabase.auth.getUser() 
if (!user) { setMessage('Bitte einloggen!'); return }
// STL hochladen 
const stlPath = `${user.id}/${Date.now()}_${stlFile.name}` 
await supabase.storage.from('models').upload(stlPath, stlFile) 
const { data: stlData } = supabase.storage.from('models').getPublicUrl(stlPath)
// Thumbnail hochladen 
const thumbPath = `${user.id}/${Date.now()}_${thumbFile.name}` 
await supabase.storage.from('thumbnails').upload(thumbPath, thumbFile) 
const { data: thumbData } = supabase.storage.from('thumbnails').getPublicUrl(thumbPath)
// Datenbank-Eintrag anlegen 
const { error } = await supabase.from('models').insert({ 
user_id: user.id, 
title, 
description, 
category, 
tags: tags.split(',').map(t => t.trim()).filter(Boolean), 
file_url: stlData.publicUrl, 
thumbnail_url: thumbData.publicUrl, 
}) 
if (error) setMessage('Fehler: ' + error.message) 
else { setMessage('Erfolgreich hochgeladen! n'); window.location.href = '/' }
} finally { 
setLoading(false)
}
}
return ( 
<div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow">
<h1 className="text-2xl font-bold mb-6">Modell hochladen</h1>
<label className="block text-sm font-medium mb-1">Titel *</label>
<input value={title} onChange={e => setTitle(e.target.value)} 
className="w-full border rounded-lg p-3 mb-4" placeholder="z.B. Organische Vase"/>
<label className="block text-sm font-medium mb-1">Beschreibung</label>
<textarea value={description} onChange={e => setDescription(e.target.value)} 
className="w-full border rounded-lg p-3 mb-4 h-28" placeholder="Was macht das Modell besonders?"/>
<label className="block text-sm font-medium mb-1">Kategorie</label>
<select value={category} onChange={e => setCategory(e.target.value)} 
className="w-full border rounded-lg p-3 mb-4">
{CATEGORIES.map(c => <option key={c}>{c}</option>)}
</select>
<label className="block text-sm font-medium mb-1">Tags (kommagetrennt)</label>
<input value={tags} onChange={e => setTags(e.target.value)} 
className="w-full border rounded-lg p-3 mb-4" placeholder="vase, organisch, dekor"/>
<label className="block text-sm font-medium mb-1">STL-Datei * (max. 50 MB)</label>
<input type="file" accept=".stl,.3mf,.obj" 
onChange={e => setStlFile(e.target.files?.[0] || null)} 
className="mb-4" />
<label className="block text-sm font-medium mb-1">Vorschaubild *</label>
<input type="file" accept="image/*" 
onChange={e => setThumbFile(e.target.files?.[0] || null)} 
className="mb-6" />
<button onClick={handleUpload} disabled={loading} 
className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold">
{loading ? 'Lädt hoch...' : 'Modell hochladen'}
</button>
{message && <p className="mt-4 text-center">{message}</p>}
</div>
)
}