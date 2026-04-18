// =====================================================
// REINDEER TYPES DATA
// =====================================================

export const REINDEER_TYPES = {
  RUDOLF: {
    id: 'RUDOLF',
    name: 'รูดอล์ฟสายสปอตไลท์',
    subtitle: 'The Shining Leader',
    emoji: '🌟',
    image: '/img/Reindeer_1.png',
    color: '#fbbf24',
    gradient: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
    description:
      'คุณคือดาวเด่นของกลุ่ม! มีความเป็นผู้นำสูง มั่นใจในตัวเอง กล้าคิดกล้าทำ บางครั้งอาจรู้สึกว่าตัวเองแปลกแยกไปบ้าง แต่ในสถานการณ์คับขัน คุณคือที่พึ่งพิงของทุกคนเสมอ จมูกแดงของคุณไม่ใช่ตำหนิ แต่คือแสงสว่างที่นำทางคนอื่นในค่ำคืนอันมืดมิด',
    strengths: 'เปล่งประกายในสิ่งที่รัก เสน่ห์ดึงดูดธรรมชาติ ตัดสินใจเด็ดขาด',
    weaknesses: 'อาจดูเหนือคนบางครั้ง รับมือกับการวิจารณ์ได้ยาก',
    compatible: 'กวางซัพพอร์ตนักปราชญ์ (The Wise Navigator) 👓',
    compatibleId: 'WISE',
  },
  CHILL: {
    id: 'CHILL',
    name: 'กวางสายชิลล์รักความสงบ',
    subtitle: 'The Chill Wanderer',
    emoji: '🍃',
    image: '/img/Reindeer_2.png',
    color: '#34d399',
    gradient: 'linear-gradient(135deg, #34d399, #10b981)',
    description:
      'คุณรักอิสระและไม่ชอบความวุ่นวาย คติประจำใจ: "ปัญหามีไว้แก้ แต่ถ้าแก้ไม่ได้ก็แค่ไปนอน" 😴 รักการกินและชอบหามุมเงียบๆ พักผ่อน ใครอยู่ด้วยก็สบายใจ ไม่มีแรงกดดัน เพราะคุณเป็นลมหายใจสดชื่นในกลุ่ม',
    strengths: 'ปรับตัวเก่ง เป็นคนสบายๆ ใครอยู่ด้วยไม่อึดอัด มีความสุขง่าย',
    weaknesses: 'อาจผัดวันประกันพรุ่งบ้าง ขาดแรงผลักดันในบางช่วง',
    compatible: 'กวางเด๋อด๋าผู้น่ารัก (The Clumsy Sweetheart) 🎀',
    compatibleId: 'CLUMSY',
  },
  PARTY: {
    id: 'PARTY',
    name: 'กวางปาร์ตี้พลังม้า',
    subtitle: 'The Party Prancer',
    emoji: '🎉',
    image: '/img/Reindeer_3.png',
    color: '#f472b6',
    gradient: 'linear-gradient(135deg, #f472b6, #ec4899)',
    description:
      'คุณคือซูเปอร์สตาร์ด้านสังคม! เอนเนอร์จี้ล้นเหลือ ไฮเปอร์สุดๆ คุยเก่ง เฟรนด์ลี่ และมักเป็นศูนย์กลางความสนุกสนาน ขาดคุณไปปาร์ตี้ก็กร่อยทันที เพราะวิเศษสุดของคุณคือการเปลี่ยนทุกโมเมนต์ให้เป็นช่วงเวลาที่น่าจดจำ',
    strengths: 'ร่าเริง สดใส เปลี่ยนเรื่องเครียดให้ตลกได้ สร้างพลังงานดีๆ ให้คนรอบข้าง',
    weaknesses: 'อาจซน/ซ่าเกินไปบางทีและลืมอ่านห้อง',
    compatible: 'รูดอล์ฟสายสปอตไลท์ (The Shining Leader) 🌟',
    compatibleId: 'RUDOLF',
  },
  WISE: {
    id: 'WISE',
    name: 'กวางซัพพอร์ตนักปราชญ์',
    subtitle: 'The Wise Navigator',
    emoji: '👓',
    image: '/img/Reindeer_4.png',
    color: '#818cf8',
    gradient: 'linear-gradient(135deg, #818cf8, #6366f1)',
    description:
      'คุณคือ "ที่ปรึกษาประจำกลุ่ม" ที่เพื่อนๆ ชอบมาขอคำแนะนำ มีเหตุผล ช่างสังเกต และคิดก่อนทำเสมอ แอบมีความเนิร์ดในสิ่งที่ตัวเองสนใจ 🤓 ถ้าต้องวางแผนอะไรซับซ้อน คุณคือคนที่ทุกคนอยากให้มาช่วย',
    strengths: 'พึ่งพาได้ เก็บความลับเก่ง มองโลกตามความเป็นจริง วิเคราะห์แม่นยำ',
    weaknesses: 'คิดมากเกินไปบางครั้ง อาจตัดสินใจช้าเพราะต้องการข้อมูลมาก',
    compatible: 'กวางปาร์ตี้พลังม้า (The Party Prancer) 🎉',
    compatibleId: 'PARTY',
  },
  CLUMSY: {
    id: 'CLUMSY',
    name: 'กวางเด๋อด๋าผู้น่ารัก',
    subtitle: 'The Clumsy Sweetheart',
    emoji: '🎀',
    image: '/img/Reindeer_5.png',
    color: '#fb7185',
    gradient: 'linear-gradient(135deg, #fb7185, #f43f5e)',
    description:
      'คุณคือโก๊ะสุดน่ารักในกลุ่ม มักทำของตก ลืมของ หรือหลงทางเป็นประจำ แต่ด้วยจิตใจดีและใสซื่อ เพื่อนๆ เลยโกรธไม่ลงและคอยเอ็นดูตลอด รอยยิ้มของคุณมีพลังพิเศษที่ทำให้คนรอบข้างใจฟูโดยไม่รู้ตัว',
    strengths: 'อ่อนโยน มองโลกในแง่ดี รอยยิ้มทำให้คนรอบข้างใจฟู จริงใจ',
    weaknesses: 'มักลืมสิ่งสำคัญ ซุ่มซ่ามนิดหน่อย แต่มันน่ารักมาก!',
    compatible: 'กวางสายชิลล์รักความสงบ (The Chill Wanderer) 🍃',
    compatibleId: 'CHILL',
  },
  INTRO: {
    id: 'INTRO',
    name: 'กวางอินดี้โลกส่วนตัวสูง',
    subtitle: 'The Mysterious Intro-Deer',
    emoji: '🎧',
    image: '/img/Reindeer_6.png',
    color: '#22d3ee',
    gradient: 'linear-gradient(135deg, #22d3ee, #06b6d4)',
    description:
      'คุณรักความสงบและหวงแหนพื้นที่ส่วนตัวสุดๆ ภายนอกอาจดูนิ่งๆ หรือเข้าถึงยาก แต่ถ้าได้เปิดใจให้ใครแล้วจะพบว่าคุณคุยสนุกมากและมีมุมกวนๆ ซ่อนอยู่เยอะ ความคิดสร้างสรรค์ของคุณมักออกมาในยามที่คนอื่นไม่คาดคิด',
    strengths: 'เป็นตัวของตัวเอง พึ่งพาตัวเองดี ไอเดียสร้างสรรค์ไม่เหมือนใคร',
    weaknesses: 'อาจดูห่างเหิน ต้องใช้เวลาสักพักในการเปิดใจ',
    compatible: 'กวางซัพพอร์ตนักปราชญ์ (The Wise Navigator) 👓',
    compatibleId: 'WISE',
  },
  GLAM: {
    id: 'GLAM',
    name: 'กวางตัวแม่ติดแกลม',
    subtitle: 'The Glamorous Comet',
    emoji: '✨',
    image: '/img/Reindeer_7.png',
    color: '#c084fc',
    gradient: 'linear-gradient(135deg, #c084fc, #a855f7)',
    description:
      'ภาพลักษณ์ต้องเป๊ะและโดดเด่นเสมอ! รสนิยมดี อัปเดตเทรนด์ใหม่ไม่พลาด มีความมั่นใจในตัวเองสูง รักสวยรักงาม และรู้ว่าตัวเองมีเสน่ห์อยู่ที่ไหน เมื่อคุณเข้าห้องทุกสายตาจะมองมาทางคุณโดยอัตโนมัติ ✨',
    strengths: 'เป็นศูนย์รวมสายตา โน้มน้าวใจคนเก่ง เป็นผู้นำแฟชั่น สไตล์ไม่เคยตก',
    weaknesses: 'อาจใช้เวลากับภาพลักษณ์มาก บางครั้งดูเหนือคน',
    compatible: 'รูดอล์ฟสายสปอตไลท์ (The Shining Leader) 🌟',
    compatibleId: 'RUDOLF',
  },
  DASHER: {
    id: 'DASHER',
    name: 'กวางนักสู้ทะลวงเป้าหมาย',
    subtitle: 'The Competitive Dasher',
    emoji: '🎯',
    image: '/img/Reindeer_8.png',
    color: '#fb923c',
    gradient: 'linear-gradient(135deg, #fb923c, #f97316)',
    description:
      'คุณมีไฟในการทำสิ่งต่างๆ สูงมาก ชอบความท้าทายและการแข่งขัน มองทุกอุปสรรคเป็นด่านในเกมที่ต้องเคลียร์และทำคะแนนสะสม (High Score) ให้ได้สูงสุด กัดไม่ปล่อยจนกว่าจะพิชิตเป้าหมายสำเร็จ!',
    strengths: 'โฟกัสเป้าหมายชัดเจน ไม่ยอมแพ้ เป็นเดอะแบกขนาดย่อมที่ทำแต้มหลักให้ทีม',
    weaknesses: 'อาจเครียดหรือกดดันตัวเองมากเกินไป ยืดหยุ่นกับแผนที่เปลี่ยนได้ยาก',
    compatible: 'กวางปาร์ตี้พลังม้า (The Party Prancer) 🎉',
    compatibleId: 'PARTY',
  },
};

// =====================================================
// QUIZ QUESTIONS
// =====================================================

export const QUESTIONS = [
  {
    id: 1,
    text: 'คืนคริสต์มาสมาถึงแล้ว ซานต้าต้องการความช่วยเหลือ คุณจะทำอะไรเป็นอย่างแรก?',
    options: [
      { text: 'ประกาศแผนปฏิบัติการและแบ่งหน้าที่ทีม', emoji: '📋', scores: { RUDOLF: 3, DASHER: 2, WISE: 1 } },
      { text: 'จัดปาร์ตี้อุ่นเครื่องก่อนออกเดินทาง!', emoji: '🎊', scores: { PARTY: 3, GLAM: 1, CLUMSY: 1 } },
      { text: 'นั่งวิเคราะห์เส้นทางที่เหมาะสมที่สุดก่อน', emoji: '🗺️', scores: { WISE: 3, INTRO: 2, DASHER: 1 } },
      { text: 'ทำของพลาดแล้วก็ไปช่วยแก้ปัญหาตามแต่ก็โอเค', emoji: '🙈', scores: { CLUMSY: 3, CHILL: 2 } },
    ],
  },
  {
    id: 2,
    text: 'เพื่อนชวนไปงานปาร์ตี้วันหยุดยาว คุณรู้สึกอย่างไร?',
    options: [
      { text: 'เยส! ฉันจะเป็นฮีโร่ประจำงานนี้', emoji: '🦸', scores: { RUDOLF: 2, PARTY: 3, GLAM: 2 } },
      { text: 'โอเค ถ้ามีของกินดีๆ ฉันไป', emoji: '🍕', scores: { CHILL: 3, CLUMSY: 1 } },
      { text: 'คือ... ฉันขอนอนบ้านได้ไหมนะ', emoji: '🛋️', scores: { INTRO: 3, CHILL: 2 } },
      { text: 'ไป! แต่ขอตรวจสอบ Guest List ก่อนนะ', emoji: '📝', scores: { WISE: 2, GLAM: 2, DASHER: 1 } },
    ],
  },
  {
    id: 3,
    text: 'คุณอธิบายสไตล์การแต่งตัวของตัวเองว่าอย่างไร?',
    options: [
      { text: 'โดดเด่น เป็นที่จดจำ ต้องเป็น Look ที่ไม่เหมือนใคร', emoji: '💃', scores: { GLAM: 3, RUDOLF: 2, PARTY: 1 } },
      { text: 'สบายๆ ใส่แล้วนอนได้เลย คือ Vibe ของฉัน', emoji: '😴', scores: { CHILL: 3, CLUMSY: 2, INTRO: 1 } },
      { text: 'เรียบ แต่มี Detail ลึกๆ ที่คนส่วนใหญ่มองข้าม', emoji: '🔍', scores: { WISE: 2, INTRO: 3 } },
      { text: 'Sport look พร้อมลุยตลอดเวลา', emoji: '⚡', scores: { DASHER: 3, RUDOLF: 1, PARTY: 1 } },
    ],
  },
  {
    id: 4,
    text: 'เจอปัญหาใหญ่โตกลางทาง คุณรับมืออย่างไร?',
    options: [
      { text: 'เข้าโหมด Crisis Management ทันที ต้องแก้ให้ได้!', emoji: '🚨', scores: { RUDOLF: 3, DASHER: 2, WISE: 1 } },
      { text: 'วิเคราะห์ข้อมูลทุกด้านก่อนตัดสินใจ', emoji: '📊', scores: { WISE: 3, DASHER: 2 } },
      { text: 'แก้แบบสบายๆ ปัญหาไม่มีวันทำให้เราหมดแรง', emoji: '☕', scores: { CHILL: 3, CLUMSY: 1 } },
      { text: 'ขอบายก่อนนะ ไปครุ่นคิดคนเดียวสักครู่', emoji: '🤔', scores: { INTRO: 3, WISE: 1 } },
    ],
  },
  {
    id: 5,
    text: 'เพื่อนสนิทขอคำแนะนำเรื่องความรัก คุณจะบอกว่าอะไร?',
    options: [
      { text: 'แนะนำอย่างมีเหตุผล พร้อม Pros & Cons', emoji: '⚖️', scores: { WISE: 3, RUDOLF: 1 } },
      { text: '"ไม่เป็นไร ทุกอย่างก็แล้วแต่กรรม~" แล้วก็กอด', emoji: '🤗', scores: { CHILL: 2, CLUMSY: 3 } },
      { text: 'รับฟังแล้วจัดปาร์ตี้ลืมเศร้า!', emoji: '🎈', scores: { PARTY: 3, GLAM: 1 } },
      { text: 'นั่งฟังอย่างเงียบๆ แต่จำทุกอย่างที่เพื่อนพูด', emoji: '👂', scores: { INTRO: 3, WISE: 1 } },
    ],
  },
  {
    id: 6,
    text: 'อะไรคือแรงจูงใจที่ทำให้คุณตื่นมาทุกเช้า?',
    options: [
      { text: 'ความท้าทายใหม่ๆ ที่รอให้พิชิต', emoji: '🏆', scores: { DASHER: 3, RUDOLF: 2, WISE: 1 } },
      { text: 'of breakfast อาหารเช้า ☕ (จริงๆ แค่นั้น)', emoji: '🥞', scores: { CHILL: 3, CLUMSY: 2 } },
      { text: 'โอกาสได้เจอผู้คนและสร้าง Connection ใหม่ๆ', emoji: '🤝', scores: { PARTY: 3, GLAM: 2, RUDOLF: 1 } },
      { text: 'โปรเจกต์ส่วนตัวที่ฉันกำลังสร้างอยู่คนเดียว', emoji: '🎨', scores: { INTRO: 3, WISE: 2 } },
    ],
  },
  {
    id: 7,
    text: 'คุณอยู่ในคืนที่ดีที่สุดในชีวิต เหตุการณ์นั้นเป็นแบบไหน?',
    options: [
      { text: 'ฉันพูดสปีชที่ยอดเยี่ยมและทุกคนปรบมือ', emoji: '🎤', scores: { RUDOLF: 3, GLAM: 2 } },
      { text: 'นอนหลับลึก ไม่มีใครปลุก 10 ชั่วโมง', emoji: '💤', scores: { CHILL: 3, INTRO: 2 } },
      { text: 'ปาร์ตี้ที่คึกคักจนลืมว่ากี่โมง', emoji: '🎊', scores: { PARTY: 3, GLAM: 1 } },
      { text: 'ได้ทุบสถิติส่วนตัวในสิ่งที่ทำ', emoji: '📈', scores: { DASHER: 3, RUDOLF: 1 } },
    ],
  },
  {
    id: 8,
    text: 'เพื่อนๆ มักบอกว่าคุณเป็นคนแบบไหนในกลุ่ม?',
    options: [
      { text: 'คนที่ทุกคนพึ่งพาได้เสมอ', emoji: '🫂', scores: { RUDOLF: 2, WISE: 3, DASHER: 1 } },
      { text: 'ตัวตลกประจำกลุ่มที่ทำให้บรรยากาศดี', emoji: '😂', scores: { PARTY: 3, CLUMSY: 2 } },
      { text: 'คนที่ดูเยือกเย็นแต่จริงๆ แล้วลึกมาก', emoji: '🌊', scores: { INTRO: 3, WISE: 1 } },
      { text: 'Style Icon ของกลุ่ม ทุกคนขอ Advice เรื่องแต่งตัว', emoji: '👗', scores: { GLAM: 3, PARTY: 1 } },
    ],
  },
  {
    id: 9,
    text: 'ถ้าคุณมีพลังพิเศษก็จะเป็นอะไร?',
    options: [
      { text: 'หยุดเวลาเพื่อวางแผนให้สมบูรณ์แบบก่อนทุกอย่าง', emoji: '⏸️', scores: { WISE: 3, DASHER: 2 } },
      { text: 'Teleport ไปที่ไหนก็ได้แบบในพริบตา', emoji: '✨', scores: { DASHER: 3, PARTY: 2, CHILL: 1 } },
      { text: 'ทำให้ทุกคนมีความสุขได้เพียงแค่ยิ้ม', emoji: '😊', scores: { CLUMSY: 3, CHILL: 2, PARTY: 1 } },
      { text: 'มองเห็น Invisible Wall และ Secret Path ได้', emoji: '🔮', scores: { INTRO: 3, WISE: 1, RUDOLF: 1 } },
    ],
  },
  {
    id: 10,
    text: 'เลือก Vibe คริสต์มาสที่ตรงกับตัวคุณที่สุด!',
    options: [
      { text: '🌟 ประกายแสงบนยอดต้นคริสต์มาสที่ทุกคนมองเห็น', emoji: '⭐', scores: { RUDOLF: 3, GLAM: 2 } },
      { text: '🍃 หิมะโปรยลงมาเงียบๆ บนหลังคาท่ามกลางคืนสงบ', emoji: '❄️', scores: { CHILL: 3, INTRO: 2 } },
      { text: '🎊 เพลงสนุกสนาน ไฟกะพริบ และเสียงหัวเราะดังลั่น', emoji: '🎶', scores: { PARTY: 3, CLUMSY: 1 } },
      { text: '🎯 ซานต้าชนะ Deadline ส่งของขวัญทั่วโลก in one night!', emoji: '🚀', scores: { DASHER: 3, DASHER: 2, WISE: 1 } },
    ],
  },
];

// =====================================================
// LOADING MESSAGES
// =====================================================

export const LOADING_MESSAGES = [
  '🦌 กำลังตรวจเช็คเขากวางของคุณ...',
  '✨ พิจารณาขนาดจมูกและฐานแสง...',
  '🎅 รอให้ซานต้าอนุมัติผล...',
  '❄️ ตรวจวัดระดับความโก๊ะ...',
  '🌟 วิเคราะห์ความสว่างของแสงภายใน...',
  '🛷 กำลัง Scan DNA กวางเรนเดียร์...',
  '🎄 ปรึกษาต้นคริสต์มาสว่าเหมาะกับสายไหน...',
  '🔮 ดูดวงกวางเรนเดียร์สำหรับคุณโดยเฉพาะ...',
];
