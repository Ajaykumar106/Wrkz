"use server"

import { revalidatePath } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

async function syncPublicUser(supabase: any, user: any) {
  if (!user) return;
  try {
    const name =
      user.user_metadata?.full_name ||
      user.email?.split('@')[0] ||
      'WRKZ User';
    await supabase.from('users').upsert(
      {
        id: user.id,
        email: user.email,
        name,
      },
      { onConflict: 'id' }
    );
  } catch {
    // Best-effort sync in case RLS or trigger handles public.users
  }
}

export async function login(formData: FormData) {
  const supabase = await createClient();

  const email = (formData.get('email') as string || '').trim();
  const password = formData.get('password') as string;

  if (!email || !email.includes('@')) {
    return { error: 'Please enter a valid email address (e.g. name@gmail.com).' };
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      return { error: error.message };
    }

    await syncPublicUser(supabase, data.user);
    revalidatePath('/', 'layout');
    revalidatePath('/profile');
    return { success: true };
  } catch {
    return { error: 'Cannot reach Supabase authentication server. Please verify your Supabase project is active (not paused) and NEXT_PUBLIC_SUPABASE_URL is correct.' };
  }
}

export async function signup(formData: FormData) {
  const supabase = await createClient();
  const email = (formData.get('email') as string || '').trim();
  const password = formData.get('password') as string;
  const fullName = (formData.get('fullName') as string || '').trim();

  if (!email || !email.includes('@')) {
    return { error: 'Please enter a valid email address (e.g. name@gmail.com).' };
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName || email.split('@')[0],
        }
      }
    });

    if (error) {
      return { error: error.message };
    }

    if (data.session && data.user) {
      await syncPublicUser(supabase, data.user);
      revalidatePath('/', 'layout');
      revalidatePath('/profile');
      return { success: true };
    }

    return {
      needsConfirmation: true,
      message: 'Account created! Please check your email inbox to confirm your link (or disable Email Confirm in Supabase Auth), then Sign In.'
    };
  } catch {
    return { error: 'Cannot reach Supabase authentication server. Please verify your Supabase project is active (not paused) and NEXT_PUBLIC_SUPABASE_URL is correct.' };
  }
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath('/', 'layout');
  revalidatePath('/profile');
}
