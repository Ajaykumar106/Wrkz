"use server"

import Razorpay from 'razorpay';
import { createClient } from '@/lib/supabase/server';
import crypto from 'crypto';

function getRazorpayClient() {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) {
    return null;
  }
  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret,
  });
}

export async function createEscrowOrder(postId: string, freelancerId: string, amount: number) {
  try {
    const razorpay = getRazorpayClient();
    if (!razorpay) {
      return { error: "Razorpay API keys are not configured yet in environment variables." };
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      throw new Error("You must be logged in to fund an escrow.");
    }

    const fee = Math.floor(amount * 0.15);
    const totalAmount = amount + fee;

    const order = await razorpay.orders.create({
      amount: totalAmount * 100,
      currency: "INR",
      receipt: `receipt_${postId}_${Date.now()}`,
    });

    const { error } = await supabase.from('escrows').insert({
      post_id: postId,
      client_id: user.id,
      freelancer_id: freelancerId,
      amount,
      fee,
      razorpay_order_id: order.id,
      status: 'locked'
    });

    if (error) {
      throw error;
    }

    return {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID
    };
  } catch (err: any) {
    console.error(err);
    return { error: err.message };
  }
}

export async function verifyPayment(orderId: string, paymentId: string, signature: string) {
  try {
    if (!process.env.RAZORPAY_KEY_SECRET) {
      return { error: "Razorpay secret is not configured." };
    }

    const text = `${orderId}|${paymentId}`;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(text)
      .digest("hex");

    if (expectedSignature === signature) {
      const supabase = await createClient();

      await supabase.from('escrows').update({
        status: 'funded',
        razorpay_payment_id: paymentId
      }).eq('razorpay_order_id', orderId);

      return { success: true };
    } else {
      return { error: "Invalid payment signature" };
    }
  } catch (err: any) {
    return { error: err.message };
  }
}
