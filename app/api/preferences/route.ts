import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
const email=process.env.DEMO_EMAIL||'hello@hakkapulse.app';
export async function GET(){try{const user=await prisma.user.upsert({where:{email},update:{},create:{email,name:'小客'}});return NextResponse.json(user)}catch{return NextResponse.json({error:'資料庫尚未連線'}, {status:503})}}
export async function PATCH(req:Request){try{const body=await req.json();const user=await prisma.user.upsert({where:{email},update:{dialect:body.dialect,reminderTime:body.reminderTime},create:{email,name:'小客',dialect:body.dialect||'sixian',reminderTime:body.reminderTime||'08:30'}});return NextResponse.json(user)}catch{return NextResponse.json({error:'偏好設定儲存失敗'}, {status:500})}}

