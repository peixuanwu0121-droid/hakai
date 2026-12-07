import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const cards = [
  { category:'職場', title:'茶水間的第一句', hakkaText:'你食飽吂？今晡日个會議還順利無？', pinyin:'ngiˇ siidˋ bauˋ mangˇ? gimˊ buˊ ngidˋ ge fuiˊ ngiˊ hanˇ sunˋ liˊ moˇ?', mandarinText:'你吃飽了嗎？今天的會議還順利嗎？', vocabularyJson:[{word:'食飽',meaning:'吃飽；也常作為日常問候'},{word:'今晡日',meaning:'今天'},{word:'順利',meaning:'順利'}] },
  { category:'生活', title:'手搖飲點一杯', hakkaText:'𠊎想愛一杯珍珠奶茶，半糖、少冰。', pinyin:'ngaiˇ xiongˋ oiˇ rhidˋ biˊ zhinˊ zhuˊ naiˇ caˇ, banˋ tongˇ, seuˋ bingˊ.', mandarinText:'我想要一杯珍珠奶茶，半糖、少冰。', vocabularyJson:[{word:'𠊎',meaning:'我'},{word:'想愛',meaning:'想要'},{word:'少冰',meaning:'少一點冰塊'}] },
  { category:'生活', title:'捷運上借過一下', hakkaText:'毋好意思，借過一下仔。', pinyin:'mˇ hoˋ iˊ siˊ, jiabˋ goˇ rhidˋ haˊ eˋ.', mandarinText:'不好意思，借過一下。', vocabularyJson:[{word:'毋好意思',meaning:'不好意思、打擾了'},{word:'一下仔',meaning:'一下子；一會兒'}] },
  { category:'家庭', title:'週末返鄉報平安', hakkaText:'阿姆，𠊎禮拜六會轉屋下，毋使掛心。', pinyin:'aˊ meˊ, ngaiˇ liˊ baiˋ liugˋ voiˊ zhonˋ vugˋ haˊ, mˇ siiˋ guaˋ simˊ.', mandarinText:'媽媽，我星期六會回家，不用掛心。', vocabularyJson:[{word:'阿姆',meaning:'媽媽'},{word:'轉屋下',meaning:'回家'},{word:'掛心',meaning:'掛念、擔心'}] },
  { category:'職場', title:'下班約同事吃飯', hakkaText:'下班後愛共下去食飯無？𠊎知得一間新開个店。', pinyin:'haˊ banˊ heuˊ oiˇ kiungˊ haˊ hiˇ siidˋ fanˋ moˇ? ngaiˇ diˊ dedˋ rhidˋ gienˊ xinˊ koiˊ ge diamˋ.', mandarinText:'下班後要不要一起去吃飯？我知道一家新開的店。', vocabularyJson:[{word:'共下',meaning:'一起'},{word:'知得',meaning:'知道'},{word:'店',meaning:'店家、餐廳'}] }
];

async function main() {
  for (const card of cards) await prisma.lessonCard.upsert({ where: { id: `seed-${card.title}` }, update: card, create: { id: `seed-${card.title}`, ...card } });
  await prisma.mediaContent.upsert({ where: { id: 'seed-media-1' }, update: {}, create: {
    id:'seed-media-1', title:'客家流行音樂｜獨立樂團現場', artist:'Hakka Pulse 精選', youtubeId:'jfKfPfyJRdk',
    lyricsJson:[
      {start:0,hakka:'行過城市个街路',pinyin:'hangˇ goˋ siiˊ siiˇ ge gaiˊ luˊ',mandarin:'走過城市的街道',words:[{word:'街路',meaning:'街道'}]},
      {start:8,hakka:'心肝肚還有故鄉',pinyin:'simˊ gonˊ duˋ hanˇ iuˇ guˋ hiongˊ',mandarin:'心裡還有故鄉',words:[{word:'心肝肚',meaning:'心裡'}]},
      {start:16,hakka:'毋使驚，慢慢講',pinyin:'mˇ siiˋ giangˊ, manˋ manˋ gongˋ',mandarin:'不用怕，慢慢說',words:[{word:'毋使驚',meaning:'不用害怕'}]}
    ]
  }});
  const email = process.env.DEMO_EMAIL || 'hello@hakkapulse.app';
  await prisma.user.upsert({ where: { email }, update: {}, create: { email, name:'小客', dialect:'sixian' } });
}
main().catch((e)=>{console.error(e);process.exit(1)}).finally(()=>prisma.$disconnect());

