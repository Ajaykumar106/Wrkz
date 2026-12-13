"use server"

import { createClient } from '@/lib/supabase/server'
import { generateEmbedding } from './ai'
import { revalidatePath } from 'next/cache'

export async function createJobPost(formData: FormData) {
  const supabase = await createClient()

  const { data: { user }, error: authError } = await supabase.auth.getUser()
  if (authError || !user) {
    return { error: 'Please sign in first to publish a job post.' }
  }

  const title = (formData.get('title') as string || '').trim()
  const description = (formData.get('description') as string || '').trim()
  const niche = (formData.get('niche') as string || '').trim()
  const budgetStr = (formData.get('budget') as string || '').trim()
  const budget = parseInt(budgetStr, 10)
  const image = formData.get('image') as File | null

  if (!title || !description || !niche || isNaN(budget)) {
    return { error: 'Missing or invalid required fields.' }
  }

  let imageUrl = null
  if (image && image.size > 0) {
    const fileExt = image.name.split('.').pop()
    const fileName = `${user.id}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`

    const { error: uploadError } = await supabase.storage
      .from('post_images')
      .upload(fileName, image, {
        cacheControl: '3600',
        upsert: false
      })

    if (uploadError) {
      console.error('Image upload failed:', uploadError)
      return { error: 'Failed to upload image. Ensure the post_images storage bucket exists and is public.' }
    }

    const { data: { publicUrl } } = supabase.storage
      .from('post_images')
      .getPublicUrl(fileName)

    imageUrl = publicUrl
  }

  try {
    try {
      await supabase.from('users').upsert(
        {
          id: user.id,
          email: user.email,
          name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'WRKZ Client'
        },
        { onConflict: 'id' }
      )
    } catch {
      // Ignore if DB trigger already handles public.users
    }

    const textToEmbed = `Job Title: ${title}\nNiche: ${niche}\nDescription: ${description}`
    const embedding = await generateEmbedding(textToEmbed)

    const payload: Record<string, any> = {
      client_id: user.id,
      title,
      description,
      niche,
      budget,
      images: imageUrl ? [imageUrl] : [],
    }
    if (embedding) {
      payload.embedding = embedding
    }

    const { error: insertError } = await supabase
      .from('posts')
      .insert(payload)

    if (insertError) {
      console.error('Database insert failed:', insertError)
      return { error: `Database error: ${insertError.message}` }
    }

    revalidatePath('/', 'page')
    revalidatePath('/profile')

    return { success: true }

  } catch (err: any) {
    console.error('Job creation failed:', err)
    return { error: err.message || 'An unexpected error occurred.' }
  }
}
