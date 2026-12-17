// 作品：一個作品一頁（/works/<slug>/），每支影片帶 VideoObject 結構化資料（12-17）。
// 客戶名稱寫「搬家公司」「拉麵店」，不寫真名（Ray 10-26、12-17 再確認）。不寫用什麼工具拍（Ray 11-08）。
// 長度、上傳日期是 YouTube 上的實際值（12-17 查）。

export interface WorkVideo {
  id: string;          // YouTube 影片 ID
  name: string;
  note: string;        // 這支是什麼
  seconds: number;
  uploaded: string;    // YYYY-MM-DD
  img: string;         // public/images/works/
  tall: boolean;
}

export interface Work {
  slug: string;
  kind: string;                 // 類型（麵包屑、卡片上的小字）
  title: string;
  subtitle: string;
  h1: string;
  pageTitle: string;
  description: string;
  lead: string;
  story: string[];              // 內文段落
  facts: [string, string][];
  videos: WorkVideo[];          // 第一支是主片，嵌在頁面上
  service?: { href: string; label: string; price: string };   // 想做這種片，看哪一頁
}

export const works: Work[] = [
  {
    slug: 'bigai-mv',
    kind: '原創 MV',
    title: '〈筆蓋〉',
    subtitle: '《矽谷之戀》MV',
    h1: '〈筆蓋〉｜《矽谷之戀》原創 MV',
    pageTitle: '〈筆蓋〉AI 原創 MV｜《矽谷之戀》主題曲｜星智未來作品',
    description: '〈筆蓋〉是小說《矽谷之戀》的原創 MV，3 分 53 秒。原創歌曲，詞 JD。2001 年的矽谷，被裁員的台灣工程師 Richard 陪 Jackie 一個字一個字學中文，最想說的那句話卻說不出口。畫面全部由 AI 生成，星智未來製作。',
    lead: '「每個人都在尋找最適合自己的筆蓋。有些人很幸運地找到，有些人一輩子都找不到。」',
    story: [
      '2001 年秋天，網路泡沫剛破。台灣工程師 Richard 抱著紙箱走出公司，在教會遇見了 Jackie。她叫他小弟弟。',
      '他陪她一個字一個字地學中文。自己最想說的那句話，卻怎麼也說不出口。',
      '這支 MV 用一首歌講 Richard 和 Jackie 的故事。歌是為這個故事寫的原創歌，詞是小說作者 JD 寫的。片中的 Richard 和 Jackie，和影集第一集是同一張臉。',
    ],
    facts: [['3 分 53 秒', '橫式 16:9，1080p'], ['原創歌曲', '詞：JD，照小說的故事寫'], ['同一張臉', '角色和影集第一集一致']],
    videos: [
      { id: 'bwoZ5Rhk-Og', name: '筆蓋｜矽谷之戀 MV', note: 'MV 全片', seconds: 233, uploaded: '2026-12-17', img: 'mv_bigai.jpg', tall: false },
    ],
    service: { href: '/services/video/#price', label: '原創 MV 製作（3–4 分鐘，含一首原創歌）', price: 'NT$60,000 起' },
  },
  {
    slug: 'silicon-valley-love',
    kind: 'AI 影集',
    title: '矽谷之戀',
    subtitle: '十集橫屏網路劇',
    h1: '《矽谷之戀》｜AI 影集第一集',
    pageTitle: '《矽谷之戀》AI 影集第一集｜改編自小說的十集網路劇｜星智未來作品',
    description: '《矽谷之戀》是改編自小說的十集 AI 影集。第一集 11 分 56 秒：2001 年被裁員的矽谷工程師，在教會遇見三個女生。15 個角色，每一顆鏡頭同一張臉，角色自己講話、不是配音。星智未來製作。',
    lead: '改編自小說。我們拿它來證明質感：臉要像、光要對、戲要有。',
    story: [
      '2001 年秋天，矽谷科技公司的停車場一天比一天空。Richard 被裁員，學長拉他去教會，他在那裡遇見了 Jenny、Linda 和 Jackie。',
      '這是一部十集的橫屏網路劇。第一集有 15 個角色，同一個角色在每一顆鏡頭都是同一張臉。角色的聲音是畫面裡自己講出來的，不是事後配音。',
    ],
    facts: [['15 個', '角色，每一顆鏡頭同一張臉'], ['11 分 56 秒', '第一集'], ['原聲', '角色自己講話，不是配音']],
    videos: [
      { id: 'ynHWBzB9UjE', name: '矽谷之戀 EP1 紙箱', note: '第一集全集', seconds: 716, uploaded: '2026-11-30', img: 'sv_jackie.jpg', tall: false },
    ],
    service: { href: '/services/short-drama/', label: 'AI 短劇製作', price: '1 分鐘 NT$12,000' },
  },
  {
    slug: 'moving-company',
    kind: '品牌短劇',
    title: '搬家公司',
    subtitle: '《搬家不用打仗》',
    h1: '搬家公司《搬家不用打仗》｜AI 品牌短劇',
    pageTitle: '搬家公司 AI 品牌短劇《搬家不用打仗》｜故事行銷案例｜星智未來作品',
    description: '搬家公司的 AI 品牌短劇《搬家不用打仗》：嚴陣以待的客人，遇到一家「您先休息就好」的搬家公司。劇情版 2 分 17 秒，另有 30 秒服務介紹版。10 個固定角色，老闆照本人做。星智未來製作。',
    lead: '嚴陣以待的客人，遇到一家「您先休息就好」的搬家公司。',
    story: [
      '「你們服務這麼好，怎麼沒有很有名？」一位客人搬完家後這樣問老闆娘。我們把這家公司的服務，做成一支有劇情的片。',
      '我們做了兩個版本。劇情版講一個懷孕八個月、第 13 次搬家的客人。30 秒服務介紹版把 11 項服務一項一個畫面講完。',
      '片中有 10 個固定角色，老闆照本人的樣子做。交片後客戶提了 6 條意見，我們 4 天內一條一條對照著改完。',
    ],
    facts: [['10 個', '固定角色，老闆照本人做'], ['11 項', '服務，一項一個畫面'], ['4 天', '照客戶 6 條意見交新版']],
    videos: [
      { id: 'muJhHmITcrY', name: '「我搬家……是逃難。」懷孕八個月的她，第 13 次搬家', note: '劇情版', seconds: 137, uploaded: '2026-10-28', img: 'ex_muJhHmITcrY.jpg', tall: true },
      { id: 'BLnlpNoc34s', name: '您先休息就好｜打包、搬運、清運、寄倉、歸位', note: '30 秒服務介紹版', seconds: 29, uploaded: '2026-10-25', img: 'ex_BLnlpNoc34s.jpg', tall: true },
      { id: 'WtVoAAHf0HI', name: '故事行銷短影音怎麼拍？', note: '這支片的幕後', seconds: 68, uploaded: '2026-10-27', img: 'ex_WtVoAAHf0HI.jpg', tall: true },
    ],
    service: { href: '/services/short-drama/', label: 'AI 短劇製作', price: '1 分鐘 NT$12,000' },
  },
  {
    slug: 'muzha-legends',
    kind: '系列短劇',
    title: '拉麵店',
    subtitle: '《木柵順便傳說》',
    h1: '拉麵店《木柵順便傳說》｜AI 系列短劇',
    pageTitle: '拉麵店 AI 系列短劇《木柵順便傳說》｜在地店家故事行銷｜星智未來作品',
    description: '拉麵店的 AI 系列短劇《木柵順便傳說》：一集一個木柵傳說，每一集都「順便」經過這家店。第一集 30 秒、第二集 54 秒，直式。老闆親自入鏡，店和菜單都是真的。星智未來製作。',
    lead: '一集一個木柵傳說，每一集都「順便」經過這家店。',
    story: [
      '這是寫給木柵人看的系列。每一集講一個在地傳說：動物園的熊貓逃出來、情侶一起拜呂洞賓會分手。故事走到一半，都會順便經過這家拉麵店。',
      '老闆親自入鏡，店面和菜單都照實景做。同一組角色每一集都可以接著用。',
    ],
    facts: [['老闆', '親自入鏡，店和菜單都是真的'], ['在地', '寫給木柵人看'], ['系列', '角色可以一直用']],
    videos: [
      { id: 'yP1UiVHHL4w', name: '木柵順便傳說 #1 動物園逃脫事件', note: '第一集', seconds: 30, uploaded: '2026-09-23', img: 'ex_yP1UiVHHL4w.jpg', tall: true },
      { id: 'sVD3FFuUbfc', name: '木柵順便傳說 #2 呂洞賓分手傳說', note: '第二集', seconds: 54, uploaded: '2026-10-28', img: 'ex_sVD3FFuUbfc.jpg', tall: true },
    ],
    service: { href: '/services/short-drama/', label: 'AI 短劇製作', price: '1 分鐘 NT$12,000' },
  },
  {
    slug: 'xingzhi-news',
    kind: '知識講解片',
    title: '星智見聞',
    subtitle: '每週一集的 AI 新聞',
    h1: '《星智見聞》｜AI 主播的知識講解片',
    pageTitle: '《星智見聞》AI 知識講解影片｜AI 主播、圖解｜星智未來作品',
    description: '《星智見聞》是星智未來每週一集的 AI 新聞講解片：把一週的科技新聞講成一個故事。AI 主播同一張臉每週出現，數字用圖解講，橫式長片加直式短片。你的產品和課程也可以這樣講。',
    lead: '把一週的科技新聞講成一個故事。你的產品也可以這樣講。',
    story: [
      '《星智見聞》是我們自己每週做的節目。每一集挑一個主題，例如手機為什麼又變貴、買晶片的錢是誰出的，從頭講到尾。',
      '主播是 AI 主播，每一集都是同一張臉。數字和流程用圖卡和圖解講。有橫式長片，也有直式短片。',
    ],
    facts: [['AI 主播', '同一張臉，每週出現'], ['圖解', '數字用畫面講'], ['兩種', '橫式長片＋直式短片']],
    videos: [
      { id: 'uiHndI-6luo', name: '手機為什麼又變貴？記憶體漲價背後，誰在賺錢', note: '第 42 週', seconds: 242, uploaded: '2026-10-14', img: 'xz_title.jpg', tall: false },
      { id: 'BwTIjtjOVRY', name: '台股一週跌 7,641 點，AI 泡沫破了嗎？', note: '較長的一集', seconds: 354, uploaded: '2026-11-22', img: 'ex_BwTIjtjOVRY.jpg', tall: false },
      { id: 'O4kO8VUCLkk', name: '算力和模型的競賽，最後誰會贏？｜曾鳴談 AI 的下一步', note: '專題', seconds: 276, uploaded: '2026-10-12', img: 'zm_title.jpg', tall: false },
      { id: 'c51DKB8a3kQ', name: '教機器人跳閃身步，結果它…', note: '直式短片', seconds: 25, uploaded: '2026-10-15', img: 'ex_c51DKB8a3kQ.jpg', tall: true },
    ],
    service: { href: '/services/explainer/', label: 'AI 知識講解影片製作', price: '3–4 分鐘 NT$20,000' },
  },
  {
    slug: 'migato',
    kind: '品牌故事',
    title: 'Migato',
    subtitle: '《Migato 的轉動之輪》',
    h1: '《Migato 的轉動之輪》｜AI 品牌起源故事',
    pageTitle: '《Migato 的轉動之輪》AI 品牌起源故事｜星智未來作品',
    description: '《Migato 的轉動之輪》是 AI 塔羅陪伴貓 Migato 的品牌起源故事，58 秒直式短片。產品還沒上市，先讓人認識它是誰、為什麼存在。角色、世界觀、聲音一次定好。星智未來製作。',
    lead: '產品還沒上市，先讓人認識它是誰、為什麼存在。',
    story: [
      'Migato 是一隻 AI 塔羅陪伴貓。在產品上市之前，我們先做了它的起源故事。',
      '故事由妮可寫、妮可配音。角色、世界觀和聲音，在這一支片裡一次定好。',
    ],
    facts: [['起源故事', '妮可寫、妮可配音'], ['先有 IP', '角色、世界觀、聲音一次定好'], ['58 秒', '直式，發在 Shorts']],
    videos: [
      { id: 'j5kpw6pp20M', name: '《Migato 的轉動之輪》', note: '起源故事', seconds: 58, uploaded: '2026-06-16', img: 'migato_a.jpg', tall: true },
    ],
    service: { href: '/services/short-drama/', label: 'AI 短劇製作', price: '1 分鐘 NT$12,000' },
  },
];

export const len = (s: number) => (s >= 60 ? `${Math.floor(s / 60)} 分 ${String(s % 60).padStart(2, '0')} 秒` : `${s} 秒`);
export const iso = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;
