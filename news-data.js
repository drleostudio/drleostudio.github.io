/* ============================================================
   Dr. Leo Studio — AI·이슈 자료실 데이터
   ------------------------------------------------------------
   새 소식은 posts 배열 맨 앞에 한 덩어리만 붙여 넣으면 됩니다.
   (화면은 날짜 내림차순으로 자동 정렬합니다.)

   복사해서 쓰는 틀:
   {
     id: "2026-01-01-example",
     category: "AI 비서",              // AI 비서 | 모델/도구 | 개발/앱 | 보안/정책 | 트렌드 노트
     date: "2026-01-01",
     title: "한 줄 제목",
     summary: "두세 문장으로 쉽게 쓴 요약.",
     highlights: ["핵심 사실 1", "핵심 사실 2"],
     points: ["책·콘텐츠에 쓸 활용 포인트"],
     tags: ["검색어", "키워드"],
     sources: [
       { label: "출처 이름 (2026-01-01)", url: "https://..." }
     ]
   },
   ============================================================ */
window.NEWS_DATA = {
  updated: "2027-01-01",
  categories: ["전체", "AI 비서", "모델/도구", "개발/앱", "보안/정책", "트렌드 노트"],
  basis: "보도·공식 안내 기반 정리",
  posts: [
    {
      id: "2027-01-01-newyear-speech-ai",
      category: "보안/정책",
      date: "2027-01-01",
      title: "2027 신년사 핵심: '모두의 AI' 확대와 AI 기본 사회·사이버 안전",
      summary: "2027년 신년사에서 대통령은 지난해 처음 선보인 '모두의 AI'를 국민과 함께 키워 나가며 인공지능 주권을 확립하고, 교육 기회 확대와 산업·일자리 대응을 통해 'AI 기본 사회'로 나아가겠다고 밝혔습니다. 아울러 해킹 등 사이버 범죄와 재난 위험 징후를 미리 포착·예방하는 '초안전 사회'와 주거·일자리·서민금융 3대 민생 과제도 함께 제시했습니다.",
      highlights: [
        "'모두의 AI' 육성: 지난해 선보인 '모두의 AI'를 국민과 함께 키워 나가며 인공지능 주권을 확립하겠다는 방향이 신년사에 공식 언급됨",
        "AI 교육·일자리 대응: 인공지능이 불러올 미래의 격차에 대비해 누구나 기술 혜택을 누릴 수 있도록 교육 기회를 확대하고, 산업 구조 전환과 일자리 문제에도 적극 대응해 'AI 기본 사회'로 나아가겠다고 밝힘",
        "초안전 사회·사이버 안전: 해킹 등 사이버 범죄와 재난 위험 징후를 미리 포착하고 피해를 예방하는 데 주력하겠다고 강조함",
        "민생·복지: 주거·일자리·서민금융 3대 민생 과제와 함께, 국가가 먼저 찾아가는 복지 자동주의 확대 방향도 함께 제시됨"
      ],
      points: [
        "AI 초보자 안내서·기초 교육 콘텐츠의 공적 맥락 근거로 참고 가능",
        "해킹·피싱 예방 등 디지털 안전 가이드와 복지 혜택 찾기 주제를 쉬운 언어로 꾸준히 정리"
      ],
      tags: ["보안/정책", "모두의 AI", "AI 기본 사회", "AI 교육", "2027 신년사", "사이버 안전"],
      sources: [
        { label: "JTV뉴스 · 2027 신년사 영상 (2027-01-01)", url: "https://www.youtube.com/watch?v=50J7F9TKm-c" }
      ],
      basis: "신년사 영상 공개 발언 요지 기반 정리 · 최종 확인은 위 출처에서"
    },
    {
      id: "2027-01-01-trend-note-newyear",
      category: "트렌드 노트",
      date: "2027-01-01",
      title: "2027년 첫날 콘텐츠 흐름: 2분대 생활 건강 영상과 새해 제도 체크",
      summary: "새해 첫날 유튜브·SNS 흐름을 살펴보면, 생활 건강은 2분대 안팎의 정보형 영상과 10~20초 초압축 동작·자가 테스트형 콘텐츠가 동시에 강세이고, AI·IT는 PC 하드웨어·신제품 이슈와 새해 첫날 AI 모델 업데이트, 2027년 1월 1일부터 바뀌는 생활·금융 제도 체크리스트가 주목받고 있습니다. 계절성 AI 캐릭터 영상과 매일 아침 짧은 자가 체크처럼 반복 포맷으로 신뢰를 쌓는 흐름도 두드러집니다.",
      highlights: [
        "생활 건강: '식사 후 30분 안에 피해야 할 행동', '겨울철 목욕 시 주의점' 같은 시간·계절 금지형 훅의 2분대 정보형 영상과 10~20초 초압축 동작·자가 테스트형 콘텐츠가 동시에 강세",
        "AI·IT: 수냉 쿨링, 차세대 그래픽카드, 폴더블폰 기능 비교, CES 2027 미리보기 등 PC 하드웨어·신제품 이슈와 새해 첫날 AI 모델 업데이트 소식",
        "제도: 2027년 1월 1일부터 바뀌는 생활·금융 제도를 근거와 함께 정리한 체크리스트형 정보의 관심이 높아짐",
        "포맷: 계절성 AI 캐릭터 영상과 매일 아침 짧은 자가 체크 시리즈처럼 반복 포맷으로 신뢰를 쌓는 흐름도 두드러짐"
      ],
      points: [
        "생활 건강 1분·10분 정도 루틴 영상: \"시간대/계절 + 피할 행동\" 오프닝과 간단한 자가 체크 도입부 실험",
        "AI·IT·각종 이슈: 2027년 달라지는 생활 제도 핵심 요약과 근거 출처 링크 정리, 향후 전자책·칼럼 소재로 축적"
      ],
      tags: ["트렌드 노트", "2027", "새해", "생활 건강", "AI·IT", "제도 변화", "콘텐츠 흐름"],
      sources: [],
      basis: "Dr. Leo Studio 내부 트렌드 관찰 기록 (2027-01-01 기준 공개 자료 요약)"
    },
    {
      id: "2026-12-31-naver-bird-smartplace",
      category: "AI 비서",
      date: "2026-12-31",
      title: "네이버 '버드', 스마트플레이스 API 연동 — 대화로 매장 관리",
      summary: "네이버가 AI '버드'와 사업자용 매장 관리 서비스 '스마트플레이스'를 연동했습니다. 대화만으로 쿠폰, 리뷰 답글, 영업시간, 메뉴, 매출까지 다룰 수 있습니다.",
      highlights: [
        "쿠폰 생성·수정, 리뷰 요약과 답글 초안 작성",
        "영업시간 변경, '새소식' 등록, 메뉴 추가·삭제",
        "POS가 연동된 매장은 요일별 매출과 인기 메뉴 조회",
        "출시 15일 만의 확장 · 19세 이상 실명·휴대폰 인증 후 일일 한도 안에서 무료"
      ],
      points: [
        "소상공인·자영업자를 위한 '매장 운영 AI 비서' 사례",
        "자영업자 대상 콘텐츠·전자책 소재"
      ],
      tags: ["네이버", "버드", "스마트플레이스", "AI 비서", "소상공인", "매장"],
      sources: [
        { label: "네이버 공식 보도자료 (2026-12-31)", url: "https://www.navercorp.com/media/pressReleasesDetail?seq=10035038" },
        { label: "연합뉴스 (2026-12-31)", url: "https://www.yna.co.kr/view/AKR20261231050700017" }
      ]
    },
    {
      id: "2026-12-30-qwen-image-audio",
      category: "모델/도구",
      date: "2026-12-30",
      title: "알리바바, Qwen-Image-3.5 · Qwen-Audio-4 공개",
      summary: "알리바바가 이미지 생성·편집 통합 모델 Qwen-Image-3.5와 음성 모델 Qwen-Audio-4를 API 전용으로 공개했습니다.",
      highlights: [
        "Qwen-Image-3.5: 참조 이미지 최대 10장, RGBA 투명 배경 직접 출력",
        "100회 이상 반복 편집에도 디테일을 유지한다는 것은 자체 주장(독립 검증 전)",
        "Qwen-Audio-4: Live 음성(풀듀플렉스, 분당 $0.039), ASR 153개 언어, TTS 138개 언어, 보이스 클로닝",
        "TTS는 Artificial Analysis 보이스 클로닝 보드 1위(1,274 Elo)"
      ],
      points: [
        "썸네일·전자책 삽화용 투명 PNG 소재 제작에 참고",
        "다국어 쇼츠 더빙 실험 소재"
      ],
      tags: ["Qwen", "알리바바", "이미지 생성", "음성", "TTS", "보이스 클로닝"],
      sources: [
        { label: "QwenCloud 변경로그 (2026-12-30)", url: "https://docs.qwencloud.com/changelog/models" },
        { label: "The Decoder (2026-12-30)", url: "https://the-decoder.com/alibaba-says-qwen-image-3-5-can-preserve-image-details-through-hundreds-of-edits/" },
        { label: "MarkTechPost (2026-12-31)", url: "https://www.marktechpost.com/2026/12/31/qwen-audio-4-live-asr-tts/" }
      ]
    },
    {
      id: "2026-12-30-claude-opus-56-retention",
      category: "보안/정책",
      date: "2026-12-30",
      title: "Anthropic, Claude Opus 5.6에 30일 데이터 보존 기본 적용",
      summary: "Claude Opus 5.6이 'Covered Model'로 지정되면서 30일 최소 데이터 보존이 기본 적용됩니다. 기업의 ZDR(제로 데이터 보존) 계약도 예외 승인 없이는 유지가 어려워집니다.",
      highlights: [
        "Opus 5.6은 12월 21일 'Covered Model'로 지정 → 30일 최소 보존 기본 적용",
        "ZDR 계약 기업도 예외 승인 없이는 API·Claude Code·클라우드 플랫폼에서 ZDR 유지가 어려움(Opus 5.5는 예외)",
        "소비자 앱에는 영향 없음 · 모델 학습에는 사용하지 않음"
      ],
      points: [
        "Claude API·Claude Code 자동화에서 민감한 자료를 다룰 때 보존 조건 확인",
        "필요하면 Opus 5.5 유지 검토"
      ],
      tags: ["Anthropic", "Claude", "Opus", "데이터 보존", "ZDR", "보안"],
      sources: [
        { label: "The Decoder (2026-12-30)", url: "https://the-decoder.com/anthropic-limits-zero-data-retention-for-businesses-using-claude-opus-5-6/" },
        { label: "Anthropic Help", url: "https://support.claude.com/en/articles/15425695" }
      ]
    },
    {
      id: "2026-12-29-kakao-hats",
      category: "AI 비서",
      date: "2026-12-29",
      title: "카카오 '하츠', 카톡 AI 비서 CBT 시작",
      summary: "카카오가 카카오톡 기반 AI 에이전트 '하츠'의 비공개 시험(CBT)을 사전 신청자 일부를 대상으로 시작했습니다. 카톡 화면에서 두 손가락으로 스와이프해 불러내 답장·요약·일정·선물·송금·혜택 조회를 돕습니다.",
      highlights: [
        "호출: 카카오톡 화면에서 두 손가락으로 스와이프",
        "메시지 답장, 대화 요약, 일정 관리, 선물 추천, 카카오페이 송금, 혜택 조회",
        "전송·송금처럼 되돌리기 힘든 작업은 실행 전에 한 번 더 확인",
        "이르면 2027년 1월 초 '브라우저 유즈' 실험실 공개, 2027년 상반기 정식 출시 예고"
      ],
      points: [
        "카톡 안에서 일을 말로 처리하는 'AI 비서' 시대가 본격화된다는 신호",
        "'AI 비서' 쇼츠·전자책 사례와 데모 소재"
      ],
      tags: ["카카오", "하츠", "카카오톡", "AI 비서", "에이전트", "CBT"],
      sources: [
        { label: "연합뉴스 (2026-12-29)", url: "https://www.yna.co.kr/view/AKR20261229089551017" },
        { label: "전자신문 (2026-12-29)", url: "https://www.etnews.com/20261229000451" }
      ]
    },
    {
      id: "2026-12-28-codex-cloud-ios-preview",
      category: "개발/앱",
      date: "2026-12-28",
      title: "OpenAI Codex Cloud, 아이폰·아이패드 앱 라이브 프리뷰",
      summary: "ChatGPT 안 Codex Cloud에서 iOS 앱을 설명하면 브라우저 기반 미리보기로 폰·태블릿에서 바로 조작하고 고칠 수 있게 됐습니다.",
      highlights: [
        "iOS 앱을 설명하면 웹 라이브 프리뷰(WebAssembly)로 보여 주고, 조작·수정 가능",
        "ChatGPT Plus·Pro·Business 대상, Xcode 없이 동작",
        "단, SwiftUI 일부만 지원 — 실제 설치·배포는 여전히 Mac + Xcode 필요",
        "Android·Watch는 미지원"
      ],
      points: [
        "앱 아이디어를 빠르게 프로토타입으로 확인",
        "전자책 부록용 미니앱·디지털 상품 실험"
      ],
      tags: ["OpenAI", "Codex", "iOS", "앱 개발", "미리보기"],
      sources: [
        { label: "OpenAI 커뮤니티 (2026-12-28)", url: "https://community.openai.com/t/build-and-preview-iphone-apps-from-your-iphone/1450446" },
        { label: "9to5Mac (2026-12-28)", url: "https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/" }
      ]
    }
  ]
};
