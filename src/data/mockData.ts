export const HERO_DATA = {
  name: "디자이너 김지영",
  role: "", // Junior Hair Designer 삭제
  slogan: "당신의 숨겨진 고유한 아름다움을 찾아드립니다.",
  description: "트렌디한 감각과 섬세한 테크닉으로 일상의 특별함을 선물하는 디자이너 김지영입니다. 넷플릭스 영화 속 주인공처럼 빛나는 당신만의 스타일을 완성해보세요.",
  mainImage: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920",
  profileImage: "https://images.unsplash.com/photo-1594744803329-e58b31de295f?auto=format&fit=crop&q=80&w=800"
};

export const STYLE_ROWS = [
  {
    id: "styles",
    title: "시그니처 스타일",
    items: [
      { 
        id: 1, 
        title: "애쉬 블루 발레아쥬", 
        tag: "컬러", 
        image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=600",
        beforeImage: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=600",
        description: "모발 끝의 손상도를 최소화하면서 투명감 있는 애쉬 블루 컬러를 표현했습니다.",
        technique: "에어터치 발레아쥬",
        time: "3.5시간",
        price: "180,000원~"
      },
      { 
        id: 2, 
        title: "레이어드 C컬펌", 
        tag: "펌", 
        image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=600",
        beforeImage: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600",
        description: "손질이 편안한 레이어드 컷에 자연스러운 C컬을 더해 볼륨감을 살렸습니다.",
        technique: "셋팅펌",
        time: "3시간",
        price: "150,000원~"
      },
      { id: 3, title: "태슬컷", tag: "커트", image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=600" },
      { id: 4, title: "밀크티 블론드", tag: "컬러", image: "https://images.unsplash.com/photo-1634449595730-f816459bc5b6?auto=format&fit=crop&q=80&w=600" },
      { id: 5, title: "시스루뱅", tag: "커트", image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=600" },
      { id: 6, title: "히피펌", tag: "펌", image: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=600" },
    ]
  },
  {
    id: "transformation",
    title: "비포 & 애프터 (변신 사례)",
    items: [
      { id: 7, title: "드라마틱 숏컷 변신", tag: "스타일 변신", image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600" },
      { id: 8, title: "탈색 후 라벤더 컬러", tag: "컬러 체인지", image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&q=80&w=600" },
      { id: 9, title: "손상모 케어 & 복구펌", tag: "모발 복구", image: "https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&q=80&w=600" },
      { id: 10, title: "뿌리 볼륨 매직", tag: "매직 세팅", image: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&q=80&w=600" },
    ]
  },
  {
    id: "growth",
    title: "성장 일지 (디자이너의 여정)",
    items: [
      { id: 11, title: "3월: 베이직 커트 마스터", tag: "교육 이수", image: "https://images.unsplash.com/photo-1560869713-7d0a29430863?auto=format&fit=crop&q=80&w=600" },
      { id: 12, title: "4월: 어드밴스 컬러 세미나", tag: "세미나", image: "https://images.unsplash.com/photo-1527799822394-30a52f2734b7?auto=format&fit=crop&q=80&w=600" },
      { id: 13, title: "5월: 비달사순 정규 코스", tag: "자격 취득", image: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=600" },
    ]
  }
];

export const PRICING_DATA = [
  {
    category: "커트",
    items: [
      { name: "디자인 커트", price: "25,000", info: "샴푸 포함" },
      { name: "앞머리 커트", price: "5,000", info: "" },
      { name: "남성 디자인 커트", price: "22,000", info: "다운펌 별도" },
    ]
  },
  {
    category: "컬러",
    items: [
      { name: "전체 염색", price: "80,000~", info: "기장 추가 발생" },
      { name: "탈색", price: "90,000~", info: "1회 기준" },
      { name: "디자인 컬러 (발레아쥬/솜브레)", price: "150,000~", info: "상담 필수" },
    ]
  },
  {
    category: "펌",
    items: [
      { name: "디자인 펌", price: "100,000~", info: "셋팅/디지털" },
      { name: "뿌리 볼륨 펌", price: "50,000", info: "" },
      { name: "남성 일반 펌", price: "70,000~", info: "다운펌 포함" },
    ]
  }
];

export const PROMOTION_INFO = "✨ 런칭 기념 전 시술 20% 할인 이벤트 중 (커트/드라이 제외)";

export const SNS_LINKS = {
  instagram: "https://instagram.com/your_id",
  kakao: "https://pf.kakao.com/_your_channel",
  blog: "https://blog.naver.com/your_id"
};

export const TECHNICAL_DETAIL = {
  description: "이번 시술은 모발 끝의 손상도를 최소화하면서 투명감 있는 애쉬 블루 컬러를 표현하는 데 집중했습니다. 프리미엄 탈색제를 사용하여 베이스를 깨끗하게 확보한 후, 보색 중화 과정을 거쳐 붉은기 없는 컬러를 완성했습니다.",
  products: "로레알 프로페셔널 이노아, 올라플렉스 No.1",
  time: "약 3시간 30분",
  technique: "에어터치 발레아쥬",
  processVideo: "https://www.w3schools.com/html/mov_bbb.mp4"
};
