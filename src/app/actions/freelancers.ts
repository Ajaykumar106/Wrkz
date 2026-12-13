"use server"

import { createClient } from '@/lib/supabase/server'
import { generateEmbedding, buildFreelancerEmbeddingText } from './ai'
import { revalidatePath } from 'next/cache'

async function ensurePublicUser(supabase: any, user: any, customName?: string) {
  try {
    const name =
      customName ||
      user.user_metadata?.full_name ||
      user.email?.split('@')[0] ||
      'WRKZ User';
    await supabase.from('users').upsert(
      { id: user.id, email: user.email, name },
      { onConflict: 'id' }
    );
  } catch {
    // Ignore if handled by DB trigger
  }
}

export async function createFreelancerProfile(formData: FormData) {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return { error: 'Please sign in first to save your freelancer profile.' }
  }

  const niche = (formData.get('niche') as string || '').trim()
  const bio = (formData.get('bio') as string || '').trim()
  const portfolioLink = (formData.get('portfolioLink') as string || '').trim()
  const fullName = (formData.get('fullName') as string || '').trim()

  if (!niche || !bio) {
    return { error: 'Please choose a niche and write a short bio.' }
  }

  try {
    await ensurePublicUser(supabase, user, fullName || undefined);

    if (fullName) {
      await supabase.auth.updateUser({
        data: { full_name: fullName, portfolio_link: portfolioLink }
      });
    } else if (portfolioLink) {
      await supabase.auth.updateUser({
        data: { portfolio_link: portfolioLink }
      });
    }

    const textToEmbed = await buildFreelancerEmbeddingText(niche, bio, [])
    const embedding = await generateEmbedding(textToEmbed)

    const payload: Record<string, any> = {
      user_id: user.id,
      niches: [niche],
      bio,
    };
    if (embedding) {
      payload.embedding = embedding;
    }

    const { error: insertError } = await supabase
      .from('freelancer_profiles')
      .upsert(payload, { onConflict: 'user_id' })

    if (insertError) {
      console.error('Database insert failed:', insertError)
      return { error: `Database error: ${insertError.message}` }
    }

    revalidatePath('/', 'layout')
    revalidatePath('/profile')

    return { success: true }

  } catch (err: any) {
    console.error('Profile creation failed:', err)
    return { error: err.message || 'An unexpected error occurred.' }
  }
}

export async function updateUserProfileDetails(formData: FormData) {
  const supabase = await createClient()
  const { data: { user }, error: authError } = await supabase.auth.getUser()

  if (authError || !user) {
    return { error: 'You must be signed in to update your profile.' }
  }

  const fullName = (formData.get('fullName') as string || '').trim()
  const niche = (formData.get('niche') as string || 'General').trim()
  const bio = (formData.get('bio') as string || '').trim()
  const portfolioLink = (formData.get('portfolioLink') as string || '').trim()
  const location = (formData.get('location') as string || 'Global').trim()
  const regionPref = (formData.get('regionPref') as string || 'india').trim()
  const payoutId = (formData.get('payoutId') as string || '').trim()

  try {
    await ensurePublicUser(supabase, user, fullName || undefined)

    const { error: authUpdateErr } = await supabase.auth.updateUser({
      data: {
        full_name: fullName || user.user_metadata?.full_name,
        portfolio_link: portfolioLink,
        location,
        region_pref: regionPref,
        payout_id: payoutId,
      }
    })

    if (authUpdateErr) {
      return { error: authUpdateErr.message }
    }

    if (bio || niche) {
      const payload: Record<string, any> = {
        user_id: user.id,
        niches: [niche || 'General'],
        bio: bio || 'Verified WRKZ member.',
      }
      const embedding = await generateEmbedding(await buildFreelancerEmbeddingText(niche, bio, []))
      if (embedding) payload.embedding = embedding

      const { error: fpErr } = await supabase
        .from('freelancer_profiles')
        .upsert(payload, { onConflict: 'user_id' })

      if (fpErr) {
        return { error: fpErr.message }
      }
    }

    revalidatePath('/', 'layout')
    revalidatePath('/profile')
    return { success: true }
  } catch (err: any) {
    return { error: err.message || 'Failed to update profile.' }
  }
}
