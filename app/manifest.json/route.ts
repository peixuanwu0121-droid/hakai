import { NextResponse } from 'next/server';
export async function GET(){ return NextResponse.json({name:'HakkaPulse 客語微學習',short_name:'HakkaPulse',description:'每日三分鐘，聽得懂也敢開口',start_url:'/',display:'standalone',background_color:'#f5f4ef',theme_color:'#f5f4ef',icons:[{src:'/icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]},{headers:{'Content-Type':'application/manifest+json'}}); }

