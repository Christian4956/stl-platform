import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers' 
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) { 
  // 1. Params und Cookies für Next.js 15 vorbereiten
  const { username } = await params
  const cookieStore = await cookies()

  // 2. Moderner Supabase Client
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

  // 3. Profil laden
  const { data: profile } = await supabase 
    .from('profiles')
    .select('*')
    .eq('username', username)
    .single()

  if (!profile) return notFound()

  // 4. Modelle des Nutzers laden
  const { data: models } = await supabase 
    .from('models')
    .select('*')
    .eq('user_id', profile.id)
    .eq('is_hidden', false) 
    .order('created_at', { ascending: false })

  return ( 
    <main className="max-w-4xl mx-auto p-6">
      <div className="flex items-center gap-6 mb-10">
        <div className="w-24 h-24 bg-gray-200 rounded-full flex-shrink-0 overflow-hidden">
          {profile.avatar_url ? (
            <img src={profile.avatar_url} className="w-full h-full rounded-full object-cover" alt={profile.username} />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-2xl bg-gray-300">👤</div>
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{profile.username}</h1>
          <p className="text-gray-500">{profile.bio || 'Noch keine Bio'}</p>
          <p className="text-sm text-gray-400 mt-1">{models?.length || 0} Modelle veröffentlicht</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4">Modelle von {profile.username}</h2>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {models?.map((m: any) => ( 
          <Link key={m.id} href={`/model/${m.id}`} className="border rounded-xl overflow-hidden hover:shadow transition"> 
            <img src={m.thumbnail_url || '/placeholder.png'} className="w-full h-36 object-cover" alt={m.title} />
            <div className="p-2">
              <p className="font-medium text-sm truncate">{m.title}</p>
            </div>
          </Link>
        ))}
        {models?.length === 0 && (
          <p className="text-gray-400 col-span-full italic">Dieser Nutzer hat noch keine Modelle hochgeladen.</p>
        )}
      </div>
    </main>
  )
}