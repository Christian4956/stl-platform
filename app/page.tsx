import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import Link from 'next/link'

export default async function HomePage() { 
  // Next.js 15 erfordert await bei cookies()
  const cookieStore = await cookies()
  
  // Die moderne Art, Supabase im Server Component zu laden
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

  const { data: models } = await supabase 
    .from('models')
    .select('id, title, thumbnail_url, download_count, category, profiles(username)') 
    .eq('is_hidden', false)
    .order('created_at', { ascending: false })
    .limit(24)

  return ( 
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">Neueste Modelle</h1>
      <p className="text-gray-500 mb-8">Kostenlose STL-Dateien zum Herunterladen</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {models?.map((model: any) => ( 
          <Link key={model.id} href={`/model/${model.id}`} 
            className="group border rounded-xl overflow-hidden hover:shadow-lg transition">
            <div className="aspect-square bg-gray-100 overflow-hidden">
              {model.thumbnail_url ? ( 
                <img src={model.thumbnail_url} alt={model.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition" />
              ) : ( 
                <div className="w-full h-full flex items-center justify-center text-4xl">■■</div>
              )}
            </div>
            <div className="p-3">
              <p className="font-semibold truncate text-sm">{model.title}</p>
              <p className="text-xs text-gray-500 mt-1">
                {model.profiles?.username} · {model.download_count} Downloads 
              </p>
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full mt-1 inline-block"> 
                {model.category}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}