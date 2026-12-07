import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
const email=process.env.DEMO_EMAIL||'hello@hakkapulse.app';
export async function POST(req:Request){
  try{const {cardId,score=80}=await req.json();const card=await prisma.lessonCard.findUnique({where:{id:cardId}});if(!card)return NextResponse.json({error:'找不到課程卡片'}, {status:404});
    const user=await prisma.user.upsert({where:{email},update:{},create:{email,name:'小客'}});const now=new Date();const today=new Date(now.getFullYear(),now.getMonth(),now.getDate());const last=user.lastPracticeDate?new Date(user.lastPracticeDate.getFullYear(),user.lastPracticeDate.getMonth(),user.lastPracticeDate.getDate()):null;
    const streakCount=last?.getTime()===today.getTime()?user.streakCount:last?.getTime()===today.getTime()-86400000?user.streakCount+1:1;
    await prisma.$transaction([prisma.userProgress.create({data:{userId:user.id,cardId,score}}),prisma.user.update({where:{id:user.id},data:{totalXp:{increment:10},streakCount,lastPracticeDate:now}})]);
    return NextResponse.json({ok:true,xp:user.totalXp+10,streak:streakCount});
  }catch{return NextResponse.json({error:'進度儲存失敗'}, {status:500})}
}

