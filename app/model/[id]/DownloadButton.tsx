'use client' 

import { createBrowserClient } from '@supabase/ssr'

export default function DownloadButton({ modelId, fileUrl }: { modelId: string, fileUrl: string }) { 
  
  // Wir erstellen den Client direkt hier drin (Sicherster Weg für Client Components)
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  async function handleDownload() { 
    // Erhöht den Zähler in der Datenbank
    await supabase.rpc('increment_downloads', { mid: modelId }) 
    
    // Öffnet die Datei (z.B. den Link zum Supabase Storage)
    if (fileUrl) {
      window.open(fileUrl, '_blank')
    }
  } 

  return ( 
    <button 
      onClick={handleDownload}
      className="w-full bg-green-600 hover:bg-green-700 text-white text-lg font-bold py-4 rounded-xl transition-colors"
    >
      Kostenlos herunterladen
    </button>
  )
}