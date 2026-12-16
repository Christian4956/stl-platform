import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers' 
import { notFound } from 'next/navigation' 
import DownloadButton from './DownloadButton'
import TipButton from './TipButton'

// Die Typisierung für params wurde auf ein Promise angepasst (Next.js 15 Standard)
export default async function ModelPage({ params }: { params: Promise<{ id: string }> }) { 
  // 1. Params müssen in Next.js 15 awaited werden
  const { id } = await params
  
  // 2. Cookies müssen awaited werden
  const cookieStore = await cookies()

  // 3. Moderner Supabase Server Client
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
      },
    }
  )

  const { data: model } = await supabase 
    .from('models')
    .select('*, profiles(username, avatar_url)')
    // Hier verwenden wir jetzt die awaited 'id'
    .eq('id', id)
    .single()

  if (!model || model.is_hidden) notFound()
  const profile = model.profiles as any

  return ( 
    <main className="max-w-4xl mx-auto p-6">
      <div className="flex gap-8 flex-col md:flex-row">
        <div className="flex-1">
          <img src={model.thumbnail_url || '/placeholder.png'} alt={model.title} 
            className="w-full rounded-xl object-contain max-h-96 bg-gray-100" />
        </div>
        <div className="flex-1">
          <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">{model.category}</span> 
          <h1 className="text-3xl font-bold mt-3 mb-2">{model.title}</h1>
          <p className="text-gray-500 mb-4">von {profile?.username} · {model.download_count} Downloads</p> 
          <p className="text-gray-700 mb-6">{model.description}</p>
          
          {model.tags?.length > 0 && ( 
            <div className="flex flex-wrap gap-2 mb-6">
              {model.tags.map((tag: string) => ( 
                <span key={tag} className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">#{tag}</span> 
              ))}
            </div>
          )}
          
          <DownloadButton modelId={model.id} fileUrl={model.file_url} />
          <TipButton modelTitle={model.title} />
        </div>
      </div>
    </main>
  )
}