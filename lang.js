// assets/js/lang.js

// assets/js/lang.js 에서 사용
const I18N = {
  kr: {
    // Navbar
    "nav.features": "기능",
    "nav.blog": "블로그",
    "nav.about": "회사소개",
    "nav.contact": "문의",
    "cta.getStarted": "시작하기",          // Get started
    "cta.login": "로그인",

    // Hero
    "hero.title": "가장 직관적인 블록체인 인텔리젼스",
    "hero.subtitle": "AML 컴플라이언스와 수사를 위해: 가장 효과적인 데이터, 가장 쉬운 분석.",
    "hero.how": "사용 방법",
    "hero.requestDemo": "데모 요청",
    "hero.reportCrime": "또는 범죄 신고하기",
    "hero.benefit.investigation": "수사를 위한 분석",
    "hero.benefit.aml": "AML 컴플라이언스",
    "hero.benefit.trial": "30일 무료 체험",

    // Section: Main Features
    "section.mainFeatures.kicker": "주요 기능",                      // "Main Features"
    "section.mainFeatures.title": "트랜사이트만의 주요 기술과 기능",
    "section.mainFeatures.subtitle": "실시간 온체인데이터 분석과 자동화, 전문화된 주체 식별, 독자적인 자금 시각화까지",

    // Cards (Strengths)
    "card.ai.title": "AI 데이터 인텔리젼스",
    "card.ai.desc": "2천만+ 고위험 주소와 8천만+ DASP 주소 식별 데이터로 국제 제재부터 국내 범죄까지 폭넓은 커버리지",
    "card.ra.title": "RA 위험평가 모델",
    "card.ra.desc": "KPMG 공동 개발 가상자산 전용 RA 모델로 FATF 국제 기준과 국내 AML 규제를 완벽하게 커버리지",
    "card.txmap.title": "트랜잭션 맵",
    "card.txmap.desc": "빠르고 직관적인 자금흐름 추적에 최적화된 독자적인 트랜잭션 맵 엔진 및 맵 기술",
    "card.kyt.title": "실시간 API KYT",
    "card.kyt.desc": "단일/다건 조회 지원, VASP의 AML 컴플라이언스를 위해 최적화된 강력한 API",
    "card.iaan.title": "기관 연합 AML 네트워크",
    "card.iaan.desc": "IAAN 프로토콜로 법집행기관·VASP·금융기관 간 국경을 넘는 AML 공조 지원",
    "card.sec.title": "보안 & 인프라",
    "card.sec.desc": "전용 VPC, DR 센터, OTP 인증 기반 접근제어로 안정성과 신뢰성 보장",

      // Service View
    "view.1.title": "가장 쉽고 직관적인 분석, 압도적 데이터 커버리지",
    "view.1.desc": "트랜사이트의 트랜잭션 맵은 누구나 직관적으로 자금 흐름을 파악할 수 있도록 설계되었습니다. 방대한 고위험 주소 데이터와 네트워크 커버리지를 기반으로, 복잡한 패턴도 손쉽게 분석할 수 있습니다.",
    "view.1.btn": "자세히 알아보기",

    "view.2.title": "익스터널 - 인터널 연계 데이터 시각화",
    "view.2.desc": "트랜사이트는 지갑 주소뿐 아니라 스마트컨트랙트와 토큰 흐름까지 연결하여 외부와 내부 데이터를 하나의 맵으로 시각화합니다. 복잡한 네트워크 관계도 직관적으로 파악하고 심층 분석할 수 있습니다.",
    "view.2.btn": "데모 요청",

    // feedbacks
    "fb.title": "트랜사이트, 어떤가요?",

    // Offcanvas Demo Form
    "form.email.label": "*이메일",
    "form.email.placeholder": "you@company.com",
    "form.email.invalid": "유효한 이메일을 입력해주시기 바랍니다.",
    "form.purpose.label": "*사용 목적 / 용도",
    "form.purpose.placeholder": "요청하고 싶은 사항을 입력해주세요. (예: TranSight Web / TranSight API / 심층 분석 서비스)",
    "form.purpose.invalid": "올바른 요청 사항을 입력해주시기 바랍니다.",
    "form.name.label": "*성/이름",
    "form.name.placeholder": "예: 홍길동",
    "form.name.invalid": "올바른 이름을 입력해주시기 바랍니다.",
    "form.org.label": "기관/기업명 (선택사항)",
    "form.org.placeholder": "예: TranSight Bank",
    "form.submit": "트랜사이트 데모 요청하기",
    "form.later": "다음에 신청하기",
    "form.note": "*본 요청에는 별도의 계정이 필요하지 않습니다. 이미 작성된 정보와 함께 메일 클라이언트가 작동됩니다.",

    "services.heading": "주요 서비스",
    "services.stats.networks": "지원 네트워크",
    "services.stats.labeling": "라벨링 데이터",
    "services.stats.krwVerified": "KRW TX 검증",

    "services.web.title": "TranSight Web",
    "services.web.desc": "수사관, 분석관, 컴플라이언스 담당자가 직접 추적·분석하고, 타 얼라이언스에 계정 동결 및 협조를 요청하는 데에 필요한 Tool & Protocol.",
    "services.web.b1": "웹 콘솔",
    "services.web.b2": "자동 생성 PDF 리포트",
    "services.web.b3": "8+ 핵심 네트워크 지원",
    "services.web.b4": "0.1s 이내의 맵 확장 속도",
    "services.web.cta": "데모 신청",

    "services.api.title": "TranSight API",
    "services.api.desc": "VASP와 스테이블코인 재단이 모든 블록체인 트랜잭션의 위험성을 점검하고 규제 요건에 맞게 대응할 수 있도록 지원하는 실시간 모니터링 서비스.",
    "services.api.b1": "실시간 KYT/KYW 모니터링",
    "services.api.b2": "다건 조회 가능 (최대 300건/요청)",
    "services.api.b3": "Webhook/SIEM 연동",
    "services.api.b4": "30+ 네트워크 지원",
    "services.api.cta": "도입 상담",

    "services.analysis.title": "전문 분석",
    "services.analysis.desc": "블록체인 전문 분석관이 직접 케이스를 심층 분석하고 증빙과 함께 리포트를 작성해 제공하는 맞춤형 서포트.",
    "services.analysis.b1": "최고 수준의 전문 기술 인력",
    "services.analysis.b2": "심층 분석 리포트 제공",
    "services.analysis.b3": "후속 수사 및 분석을 위한 가이드라인",
    "services.analysis.b4": "대량 데이터 패턴 분석",
    "services.analysis.cta": "분석 요청",

    "footer.copy": "© 2025 Bonanza Factory | 주식회사 보난자팩토리 · All rights reserved.",
    "footer.ceo": "대표이사: 김영석",
    "footer.privacy": "개인정보보호책임자: 이찬행",
    "footer.bizno": "사업자등록번호: 818-88-00715",
    "footer.addr": "서울특별시 영등포구 양평로 12, 정오빌딩 7층",
    "footer.isms": "ISMS 인증",
    "footer.isms.scope": "통합입출금 서비스 & 블록체인 고위험거래검증 관련 서비스",
    "footer.isms.valid": "2024.01.18–2027.01.17",
    "footer.iso9001": "ISO 9001",
    "footer.iso14001": "ISO 14001",
    "footer.iso.desc": "품질경영 국제표준",

    "fb.1.quote": "TranSight의 트랜잭션 맵과 위험평가 기능은 우리가 기존에 쓰던 툴보다 훨씬 직관적이고 빠릅니다. 특히 고위험 주소를 사전에 탐지할 수 있어 AML 대응이 크게 강화되었습니다.",
    "fb.1.author": "OO뱅크 AML 담당자",

    "fb.2.quote": "국내 규제에 맞춘 RA 모델이 내장돼 있어서 내부 보고서 작성이 훨씬 수월해졌습니다. 실시간 API 조회는 대량 거래 모니터링에 최적화되어 있습니다.",
    "fb.2.author": "OO페이 AML 담당자",

    "fb.3.quote": "수사 현장에서 수십, 수백 개 지갑을 동시에 추적할 때 TranSight만큼 명확하게 흐름을 잡아주는 솔루션은 없었습니다. 사건 보고용 리포트도 자동으로 PDF로 뽑히는 점이 특히 유용했습니다.",
    "fb.3.author": "최OO 수사관",

    "fb.4.quote": "스마트컨트랙트와 토큰 거래까지 연계해 보여주는 시각화 덕분에, 단순 지갑 추적을 넘어서 복잡한 디파이 패턴도 파악할 수 있게 됐습니다.",
    "fb.4.author": "김OO 수사관",

    "fb.5.quote": "국제 기준(FATF)을 충족하면서도 국내 특화 데이터가 잘 반영되어 있어서, 거래소 내부 FDS 모니터링과 함께 쓰기에 최적입니다.",
    "fb.5.author": "OO거래소 AML 담당자",

    "fb.6.quote": "다건 조회 API로 수백 건의 주소를 한 번에 위험 스코어링 할 수 있어서 운영팀의 처리 속도가 월등히 빨라졌습니다.",
    "fb.6.author": "OO거래소 FDS 담당자",

    "fb.7.quote": "트랜사이트는 단순한 AML 툴이 아니라, 기획 단계에서도 활용할 수 있는 강력한 분석 플랫폼입니다. 외부 데이터와 내부 시스템을 연계할 수 있는 확장성이 특히 인상적입니다.",
    "fb.7.author": "OO플랫폼 기획자"
  },

  en: {
    // Navbar
    "nav.features": "Features",
    "nav.blog": "Blog",
    "nav.about": "About",
    "nav.contact": "Contact",
    "cta.getStarted": "Get started",
    "cta.login": "Login",

    // Hero
    "hero.title": "For your easiest Crypto Analysis",
    "hero.subtitle": "For AML Compliance, For Investigation, The Most Effective Data, Easiest Analysis.",
    "hero.how": "How it works",
    "hero.requestDemo": "Request a Demo",
    "hero.reportCrime": "or Report a Crime",
    "hero.benefit.investigation": "For Investigation",
    "hero.benefit.aml": "For AML Compliance",
    "hero.benefit.trial": "30 day free trial",

    // Section: Main Features
    "section.mainFeatures.kicker": "Main Features",
    "section.mainFeatures.title": "Key Technical Advantages & Services",
    "section.mainFeatures.subtitle": "From real-time on-chain data analysis and automation to specialized entity identification and proprietary fund-flow visualization",

    // Cards (Strengths)
    "card.ai.title": "AI Data Intelligence",
    "card.ai.desc": "20M+ high-risk addresses and 80M+ DASP identifications covering everything from international sanctions to domestic crimes",
    "card.ra.title": "RA Risk Assessment Model",
    "card.ra.desc": "A crypto-native RA model co-developed with KPMG that fully aligns with FATF standards and Korean AML regulations",
    "card.txmap.title": "Transaction Map",
    "card.txmap.desc": "A proprietary map engine optimized for fast, intuitive fund-flow tracing",
    "card.kyt.title": "Real-time API KYT",
    "card.kyt.desc": "Single/batch queries with a powerful API optimized for VASP AML compliance",
    "card.iaan.title": "IAAN Network",
    "card.iaan.desc": "IAAN(Institutional Alliance AML Network) protocol enables cross-border AML cooperation among law enforcement, VASPs, and financial institutions",
    "card.sec.title": "Security & Infrastructure",
    "card.sec.desc": "Dedicated VPC, DR center, and OTP-based access controls for reliability and trust",

    // Service View
    "view.1.title": "Easy and Intuitive Analysis, Dominant Data Coverage",
    "view.1.desc": "TranSight TX Map is designed based on focusing to provide easiest understanding of entity and fund flow identifying for investigators.",
    "view.1.btn": "Get Details",
    "view.2.title": "External - Internal TX Visualization",
    "view.2.desc": "In case of Transactions conencted between external TX and Internal TX, TranSight also provides the most intuitive visualization view.",
    "view.2.btn": "Request Demo",
    
    // feedbacks
    "fb.title" : "What our customers are saying about us",

    // SB
    "sb.title" : "TranSight x SaferBlock",
    "sb.subtitle" : "SaferBlock is a Open Platform connected to TranSight, providing Crypto Crime report and AI Insights.",

    // Offcanvas Demo Form
    "form.header" : "Wanna try TranSight?",
    "form.email.label": "*Email",
    "form.email.placeholder": "you@company.com",
    "form.email.invalid": "Please enter a valid email address.",
    "form.purpose.label": "*Purpose / Use case",
    "form.purpose.placeholder": "Tell us what you need (e.g., TranSight Web / TranSight API / Deep-dive analysis service).",
    "form.purpose.invalid": "Please enter a valid request.",
    "form.name.label": "*Last / First name",
    "form.name.placeholder": "e.g., Hong Gildong",
    "form.name.invalid": "Please enter a valid name.",
    "form.org.label": "Organization / Company (optional)",
    "form.org.placeholder": "e.g., TranSight Bank",
    "form.submit": "Request TranSight Demo",
    "form.later": "Maybe later",
    "form.note": "*No account required. Your mail client will open with the details you provided.",

    "services.heading": "Main Services",
    "services.stats.networks": "Networks",
    "services.stats.labeling": "Labeling Data",
    "services.stats.krwVerified": "KRW TX Verified",

    "services.web.title": "TranSight Web",
    "services.web.desc": "Tool & protocol for investigators, analysts, and compliance officers to trace and analyze directly, and request account freezes and cooperation across the alliance.",
    "services.web.b1": "Web console",
    "services.web.b2": "Auto-generated PDF reports",
    "services.web.b3": "Supports 8+ core networks",
    "services.web.b4": "Sub-0.1s map expansion",
    "services.web.cta": "Request Demo",

    "services.api.title": "TranSight API",
    "services.api.desc": "A real-time monitoring service that helps VASPs and stablecoin foundations assess the risk of all blockchain transactions and respond in line with regulatory requirements.",
    "services.api.b1": "Real-time KYT/KYW monitoring",
    "services.api.b2": "Batch queries (up to 300/request)",
    "services.api.b3": "Webhook/SIEM integration",
    "services.api.b4": "30+ networks supported",
    "services.api.cta": "Talk to Sales",

    "services.analysis.title": "Professional Analysis",
    "services.analysis.desc": "Expert blockchain analysts perform a deep-dive on your case and deliver an evidence-backed report tailored to your needs.",
    "services.analysis.b1": "Top-tier specialist team",
    "services.analysis.b2": "In-depth analysis report",
    "services.analysis.b3": "Guidelines for follow-on investigation and analysis",
    "services.analysis.b4": "Large-scale data pattern analysis",
    "services.analysis.cta": "Request Analysis",

    "footer.copy": "© 2025 Bonanza Factory · All rights reserved",
    "footer.ceo": "CEO: Youngseok Kim",
    "footer.privacy": "Chief Privacy Officer: Chanhaeng Lee",
    "footer.bizno": "Business Registration No.: 818-88-00715",
    "footer.addr": "7F, Jeongo Bldg, 12 Yangpyeong-ro, Yeongdeungpo-gu, Seoul",
    "footer.isms": "ISMS Certified",
    "footer.isms.scope": "Integrated deposit/withdrawal & blockchain high-risk transaction verification services",
    "footer.isms.valid": "2024.01.18–2027.01.17",
    "footer.iso9001": "ISO 9001",
    "footer.iso14001": "ISO 14001",
    "footer.iso.desc": "International Standard for Quality Management",

    "fb.1.quote": "TranSight’s transaction map and risk assessment are far more intuitive and faster than the tools we used before. Early detection of high-risk addresses has significantly strengthened our AML response.",
    "fb.1.author": "OO Bank AML Officer",

    "fb.2.quote": "With a built-in RA model aligned to domestic regulations, drafting internal reports has become much easier. The real-time API is optimized for monitoring large volumes of transactions.",
    "fb.2.author": "OO Pay AML Officer",

    "fb.3.quote": "On site, when tracking dozens or hundreds of wallets at once, nothing captured the flow as clearly as TranSight. The auto-generated PDF reports for case submissions were especially useful.",
    "fb.3.author": "Investigator Choi",

    "fb.4.quote": "By visualizing links across smart contracts and token transfers, we can go beyond simple wallet tracing and understand complex DeFi patterns.",
    "fb.4.author": "Investigator Kim",

    "fb.5.quote": "It meets FATF standards while reflecting domestic, domain-specific data well, making it ideal alongside our exchange’s internal FDS monitoring.",
    "fb.5.author": "OO Exchange AML Officer",

    "fb.6.quote": "The batch-query API lets us risk-score hundreds of addresses at once, dramatically accelerating our operations team’s throughput.",
    "fb.6.author": "OO Exchange FDS Officer",

    "fb.7.quote": "TranSight isn’t just an AML tool—it’s a powerful analytics platform we can use even in the planning stage. Its extensibility to link external data with internal systems is particularly impressive.",
    "fb.7.author": "OO Platform Planner"
    }
};


function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const txt = dict[key];
    if (!txt) return;
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = txt;
    } else {
      el.textContent = txt;
    }
  });
  const cur = document.getElementById("currentLang");
  if (cur) cur.textContent = lang.toUpperCase();
  document.documentElement.setAttribute("lang", lang === "kr" ? "ko" : "en");
  localStorage.setItem("lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("lang") || "kr";
  applyLang(saved);

  document.querySelectorAll("[data-lang]").forEach(a => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      applyLang(a.dataset.lang);
    });
  });
});
