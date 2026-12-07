import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
export async function GET(){try{const cards=await prisma.lessonCard.findMany({orderBy:{createdAt:'asc'}});return NextResponse.json(cards)}catch{return NextResponse.json({error:'資料庫尚未連線或尚未初始化'}, {status:503})}}

