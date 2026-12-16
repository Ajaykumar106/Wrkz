import { createClient } from '@/lib/supabase/server'
import { ProfileClient } from '@/components/ProfileClient'

export default async function ProfilePage() {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return (
        <ProfileClient
          user={null}
          freelancerProfile={null}
          userPosts={[]}
          escrows={[]}
        />
      )
    }

    const { data: freelancerProfile } = await supabase
      .from('freelancer_profiles')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle()

    const { data: userPosts } = await supabase
      .from('posts')
      .select('*')
      .eq('client_id', user.id)
      .order('created_at', { ascending: false })

    const { data: escrows } = await supabase
      .from('escrows')
      .select('*')
      .or(`freelancer_id.eq.${user.id},client_id.eq.${user.id}`)
      .order('created_at', { ascending: false })

    return (
      <ProfileClient
        user={user}
        freelancerProfile={freelancerProfile || null}
        userPosts={userPosts || []}
        escrows={escrows || []}
      />
    )
  } catch {
    return (
      <ProfileClient
        user={null}
        freelancerProfile={null}
        userPosts={[]}
        escrows={[]}
      />
    )
  }
}
