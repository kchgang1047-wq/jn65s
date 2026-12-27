// Official JITOOL JN65S (Siding Coil Nailer — 사이딩 코일 네일러)
// Transcribed from official Instruction Manual (Rev. June.2025) & Part List (개정일: 2024/07/09)

export const JN65S_SPECS = {
  model: 'JN65S',
  subtitle: '15° 사이딩 코일 네일러 (Siding Coil Nailer)',
  brand: 'JITOOL (제일타카)',
  revision: '2024.07.09 / Rev. June.2025',
  dimensions: '305(L) × 263(H) × 126(W) mm',
  weight: '2.1 kg (4.6 lbs)',
  operatingPressure: '5.0 ~ 8.0 kgf/cm² (70 ~ 120 PSI)',
  airInlet: '1/4" NPT',
  capacity: '1 Roll (200 ~ 300 Nails)',
  collation: '15° 와이어 연결못 (45~65mm) / 15° 플라스틱 시트 연결못 (32~65mm)',
  shankDia: 'Ø2.3 ~ Ø2.5 mm (.092" ~ .099")',
  headDia: 'Ø5.0 ~ Ø6.0 mm (.197" ~ .236")',
  platformSteps: [
    { step: 1, label: 'Step 1 (하단)', nails: '60, 65mm (2-3/8", 2-1/2")' },
    { step: 2, label: 'Step 2', nails: '50, 57mm (2", 2-1/4")' },
    { step: 3, label: 'Step 3', nails: '40, 45mm (1-5/8", 1-3/4")' },
    { step: 4, label: 'Step 4 (상단)', nails: '32, 38mm (1-1/4", 1-1/2")' }
  ],
  applications: [
    '외장 사이딩(시멘트 사이딩·목재 사이딩) 고속 시공',
    '지붕 철판·데크 및 건축 외장 판넬 작업',
    '목조주택 쉬딩(OSB 합판) 및 펜스 시공',
    '노 마 패드(#102) 장착 시 마감재 스크래치 방지 정밀 타정'
  ]
};

export const ASSEMBLY_GROUPS = [
  { id: 'all', label: '전체 부품 (102)', color: '#94a3b8' },
  { id: 'cap', label: '헤드 캡 · 배기 · 밸브', color: '#e1262e' },
  { id: 'cylinder', label: '실린더 · 피스톤', color: '#38bdf8' },
  { id: 'body', label: '바디 · 그립 · 엔드캡', color: '#cbd5e1' },
  { id: 'trigger', label: '방아쇠 · 밸브 · 뎁스', color: '#f59e0b' },
  { id: 'nose', label: '노즈 · 도어 · 피드폴', color: '#a855f7' },
  { id: 'magazine', label: '코일 매거진 · 플렛폼', color: '#22c55e' }
];

// Complete Official 102 BOM Parts (No. 1 ~ 102)
export const BOM_PARTS = [
  { no: 1,  name: '볼트 (M6X15L)', code: 'ZN-06-150', qty: 1, group: 'cap', meshId: 'cap' },
  { no: 2,  name: '배기 와셔', code: 'CT64-C-007', qty: 1, group: 'cap', meshId: 'cap' },
  { no: 3,  name: '배기 커버', code: 'JN65S-C-003', qty: 1, group: 'cap', meshId: 'cap' },
  { no: 4,  name: '볼트 (M5X25L)', code: 'Z-05-250', qty: 6, group: 'cap', meshId: 'cap' },
  { no: 5,  name: '스프링 와셔 (for M5)', code: 'W-05', qty: 4, group: 'cap', meshId: 'cap' },
  { no: 6,  name: '캡', code: 'JN65S-C-001', qty: 1, group: 'cap', meshId: 'cap' },
  { no: 7,  name: '개스킷', code: 'JN65S-C-002', qty: 1, group: 'cap', meshId: 'cap' },
  { no: 8,  name: '피스톤 스토퍼', code: 'JN45R-H-005', qty: 1, group: 'cap', meshId: 'headValve' },
  { no: 9,  name: '헤드 밸브 스프링', code: 'JN45R-H-006', qty: 1, group: 'cap', meshId: 'headValve' },
  { no: 10, name: '헤드 밸브 오링 (인)', code: 'JN45R-H-003', qty: 1, group: 'cap', meshId: 'headValve' },
  { no: 11, name: '헤드 밸브', code: 'JN45R-H-001', qty: 1, group: 'cap', meshId: 'headValve' },
  { no: 12, name: '헤드 밸브 오링 (아웃)', code: 'JN45R-H-004', qty: 1, group: 'cap', meshId: 'headValve' },
  { no: 13, name: '헤드 밸브 실', code: 'JN45R-H-002', qty: 1, group: 'cap', meshId: 'headValve' },

  { no: 14, name: '피스톤 오링', code: 'JN65S-P-003', qty: 1, group: 'cylinder', meshId: 'piston' },
  { no: 15, name: '피스톤 어셈블리', code: 'JN65S-P-P002', qty: 1, group: 'cylinder', meshId: 'piston' },
  { no: 16, name: '피스톤 세트', code: 'JN65S-P-P001', qty: 1, group: 'cylinder', meshId: 'piston' },
  { no: 17, name: '실린더', code: 'JN65S-A-001', qty: 1, group: 'cylinder', meshId: 'cylinder' },
  { no: 18, name: '실린더 오링', code: 'JNS45-A-005', qty: 1, group: 'cylinder', meshId: 'cylinder' },
  { no: 19, name: '실린더 가이드', code: 'JN65S-A-002', qty: 1, group: 'cylinder', meshId: 'cylinder' },
  { no: 20, name: '실린더 가이드 오링', code: 'JPS38R-A-006', qty: 1, group: 'cylinder', meshId: 'cylinder' },
  { no: 21, name: '서플라이 홀 실', code: 'JN65S-A-007', qty: 1, group: 'cylinder', meshId: 'bumper' },
  { no: 22, name: '범퍼', code: 'JN65S-A-003', qty: 1, group: 'cylinder', meshId: 'bumper' },

  { no: 23, name: '더스트 커버', code: 'JN65S-S-011', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 24, name: '그립', code: 'CT64R3-B-004', qty: 1, group: 'body', meshId: 'grip' },
  { no: 25, name: '바디', code: 'JN65S-B-001', qty: 1, group: 'body', meshId: 'body' },
  { no: 26, name: '엔드 캡 오링', code: 'JN45-B-003', qty: 1, group: 'body', meshId: 'endCap' },
  { no: 27, name: '엔드 캡', code: 'JN45-B-002', qty: 1, group: 'body', meshId: 'endCap' },
  { no: 28, name: '플러그 캡', code: 'CT64-B-006', qty: 1, group: 'body', meshId: 'airPlug' },
  { no: 29, name: '에어 플러그', code: 'CT64-B-005', qty: 1, group: 'body', meshId: 'airPlug' },

  { no: 30, name: '밸브 세트', code: 'NV2-V-P001', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 31, name: '밸브 오링 (중)', code: 'NV-V-001', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 32, name: '플런저 캡 오링', code: 'CT64-V-011', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 33, name: '밸브', code: 'NV2-V-003', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 34, name: '밸브 핀 (Ø3x14.2L)', code: 'NV-V-013', qty: 2, group: 'trigger', meshId: 'triggerValve' },
  { no: 35, name: '밸브 플런저 오링 (상)', code: 'NV-V-004', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 36, name: '밸브 플런저', code: 'NV2-V-007', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 37, name: '밸브 플런저 씰', code: 'NV2-V-005', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 38, name: '밸브 플런저 오링 (하)', code: 'NV-V-006', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 39, name: '플런저 오링', code: 'CT64-V-008', qty: 2, group: 'trigger', meshId: 'triggerValve' },
  { no: 40, name: '플런저 스프링', code: 'NV2-V-009', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 41, name: '플런저', code: 'NV-V-010', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 42, name: '플런저 캡', code: 'NV-V-012', qty: 1, group: 'trigger', meshId: 'triggerValve' },

  { no: 43, name: '뎁스 하우징 A', code: 'JN65S-S-003', qty: 1, group: 'trigger', meshId: 'depthDial' },
  { no: 44, name: '롤핀 (Ø2.5x8L)', code: 'R-25-080', qty: 2, group: 'trigger', meshId: 'depthDial' },
  { no: 45, name: '커넥터 스프링', code: 'JN65S-S-002', qty: 1, group: 'trigger', meshId: 'depthDial' },
  { no: 46, name: '커넥터', code: 'JN65S-S-005', qty: 1, group: 'trigger', meshId: 'depthDial' },
  { no: 47, name: '뎁스 다이얼', code: 'JN65S-S-007', qty: 1, group: 'trigger', meshId: 'depthDial' },
  { no: 48, name: '뎁스 하우징 B', code: 'JN65S-S-004', qty: 1, group: 'trigger', meshId: 'depthDial' },
  { no: 49, name: '방아쇠 핀', code: 'FN2190-T-008', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 50, name: '겉 방아쇠', code: 'FN3490-T-001', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 51, name: '속 방아쇠', code: 'JN65S-T-002', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 52, name: '롤핀 (Ø2.5x16L)', code: 'R-25-160', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 53, name: '락 너트 (for M5)', code: 'NN-05', qty: 2, group: 'body', meshId: 'body' },
  { no: 54, name: '핀 스토퍼 오링', code: 'CT64-M-008', qty: 1, group: 'body', meshId: 'body' },
  { no: 55, name: '링 플레이트', code: 'JN65S-M-017', qty: 2, group: 'body', meshId: 'body' },
  { no: 56, name: '롤핀 (Ø3x30L)', code: 'R-30-300', qty: 1, group: 'body', meshId: 'body' },
  { no: 57, name: '롤핀 (Ø3x22L)', code: 'R-30-220', qty: 1, group: 'body', meshId: 'body' },
  { no: 58, name: '피딩 라인 홀 씰', code: 'JN45R-B-009', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 59, name: '노즈 오링', code: 'JN65S-B-010', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 60, name: '핀 리테이너', code: 'CS2638-G-008', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 61, name: '프로텍터', code: 'JN65S-S-010', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 62, name: '프로텍터 부싱', code: 'JN65S-S-014', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 63, name: '핀 리테이너', code: 'JN45R-M-008', qty: 2, group: 'magazine', meshId: 'magazine' },
  { no: 64, name: '노즈', code: 'JN65S-G-001', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 65, name: '피드 피스톤 오링 (실)', code: 'JN45R-G-014', qty: 1, group: 'nose', meshId: 'feedPawl' },
  { no: 66, name: '핀 리테이너', code: 'JN70C-G-018', qty: 1, group: 'nose', meshId: 'feedPawl' },
  { no: 67, name: '피드 피스톤', code: 'JN65S-G-012', qty: 1, group: 'nose', meshId: 'feedPawl' },
  { no: 68, name: '피드 피스톤 오링 (슬립)', code: 'JN70C-G-013', qty: 1, group: 'nose', meshId: 'feedPawl' },
  { no: 69, name: '피드 피스톤 스프링', code: 'JN65S-G-016', qty: 1, group: 'nose', meshId: 'feedPawl' },
  { no: 70, name: '피드 피스톤 범퍼', code: 'JN100C-G-015', qty: 1, group: 'nose', meshId: 'feedPawl' },
  { no: 71, name: '피드 피스톤 캡', code: 'JN65S-G-017', qty: 1, group: 'nose', meshId: 'feedPawl' },
  { no: 72, name: '스냅링 (Ø26)', code: 'IS-26', qty: 1, group: 'nose', meshId: 'feedPawl' },
  { no: 73, name: '볼트 (M6X22L)', code: 'ZN-06-220', qty: 4, group: 'nose', meshId: 'nose' },
  { no: 74, name: '매거진 핀', code: 'JN70C-M-007', qty: 2, group: 'magazine', meshId: 'magazine' },
  { no: 75, name: '뎁스 바', code: 'JN65S-S-006', qty: 1, group: 'nose', meshId: 'contactArm' },
  { no: 76, name: '스토퍼 오링', code: 'JN65S-S-008', qty: 1, group: 'nose', meshId: 'contactArm' },
  { no: 77, name: '콘텍트 암', code: 'JN65S-S-001', qty: 1, group: 'nose', meshId: 'contactArm' },
  { no: 78, name: '이링 (Ø3)', code: 'E-030', qty: 1, group: 'nose', meshId: 'contactArm' },
  { no: 79, name: '체크폴 핀', code: 'JN65S-G-009', qty: 1, group: 'nose', meshId: 'door' },
  { no: 80, name: '핀 리테이너', code: 'JN100C-G-022', qty: 1, group: 'nose', meshId: 'door' },
  { no: 81, name: '도어', code: 'JN65S-G-002', qty: 1, group: 'nose', meshId: 'door' },
  { no: 82, name: '도어 래치 스프링', code: 'JN100C-G-011', qty: 1, group: 'nose', meshId: 'door' },
  { no: 83, name: '도어 래치', code: 'JN100C-G-010', qty: 1, group: 'nose', meshId: 'door' },
  { no: 84, name: '도어 래치 핀', code: 'JN100C-G-021', qty: 1, group: 'nose', meshId: 'door' },
  { no: 85, name: '체크폴 A', code: 'JN65S-G-007', qty: 1, group: 'nose', meshId: 'door' },
  { no: 86, name: '체크폴 스프링 A', code: 'JN65S-G-008', qty: 1, group: 'nose', meshId: 'door' },
  { no: 87, name: '체크폴 B', code: 'JN65S-G-018', qty: 1, group: 'nose', meshId: 'door' },
  { no: 88, name: '스토퍼 스프링', code: 'JN45-M-009', qty: 1, group: 'nose', meshId: 'door' },
  { no: 89, name: '도어 커버', code: 'JN65S-G-019', qty: 1, group: 'nose', meshId: 'door' },
  { no: 90, name: '스프링 와셔 (for M4)', code: 'W-04', qty: 1, group: 'nose', meshId: 'door' },
  { no: 91, name: '볼트 (M4X12L)', code: 'ZN-04-120', qty: 1, group: 'nose', meshId: 'door' },
  { no: 92, name: '피드폴 스프링', code: 'JN65S-G-005', qty: 1, group: 'nose', meshId: 'feedPawl' },
  { no: 93, name: '피드폴', code: 'JN65S-G-004', qty: 1, group: 'nose', meshId: 'feedPawl' },
  { no: 94, name: '피드폴 핀', code: 'JN65S-G-006', qty: 1, group: 'nose', meshId: 'feedPawl' },

  { no: 95,  name: '매거진 커버', code: 'JN65S-M-002', qty: 1, group: 'magazine', meshId: 'magCover' },
  { no: 96,  name: '스프링 후크', code: 'JN65S-M-015', qty: 1, group: 'magazine', meshId: 'platform' },
  { no: 97,  name: '플렛폼 스프링', code: 'JN70C-M-009', qty: 1, group: 'magazine', meshId: 'platform' },
  { no: 98,  name: '방진재', code: 'JN65S-M-016', qty: 1, group: 'magazine', meshId: 'platform' },
  { no: 99,  name: '플렛폼', code: 'JN65S-M-003', qty: 1, group: 'magazine', meshId: 'platform' },
  { no: 100, name: '매거진 바디', code: 'JN65S-M-001', qty: 1, group: 'magazine', meshId: 'magazine' },
  { no: 101, name: '스프링 후크', code: 'JN70C-M-015', qty: 1, group: 'magazine', meshId: 'magazine' },
  { no: 102, name: '노마패드', code: 'JN65S-S-013', qty: 1, group: 'nose', meshId: 'noMarPad' }
];

export const MESH_INFO = {
  cap: {
    title: '상부 헤드 캡 & 360° 배기 커버',
    group: '헤드 캡 · 배기 · 밸브',
    partNos: '#1 ~ #7',
    codes: 'JN65S-C-001 · JN65S-C-003 · JN65S-C-002',
    desc: '실린더 상단을 밀폐하는 크림슨 레드 다이캐스트 캡(#6)과 공구 없이 360° 배기 방향을 회전 조절할 수 있는 흑색 배기 커버(#3) 어셈블리입니다.'
  },
  headValve: {
    title: '고속 헤드 밸브 & 피스톤 스토퍼',
    group: '헤드 캡 · 배기 · 밸브',
    partNos: '#8 ~ #13',
    codes: 'JN45R-H-001 · JN45R-H-005 · JN45R-H-006',
    desc: '트리거 파일럿 압력 변화에 순식간에 반응해 압축공기를 실린더 상부로 공급하는 메인 헤드 밸브(#11)와 복원 스프링(#9)입니다.'
  },
  cylinder: {
    title: '정밀 알루미늄 실린더 & 가이드',
    group: '실린더 · 피스톤',
    partNos: '#17 ~ #20',
    codes: 'JN65S-A-001 · JN65S-A-002 · JNS45-A-005',
    desc: '65mm 사이딩 코일 못을 강력하게 타정할 수 있도록 대구경 내경을 정밀 가공한 실린더(#17)와 리턴 에어 챔버용 실린더 가이드(#19)입니다.'
  },
  piston: {
    title: '피스톤 세트 & 원형 드라이버 블레이드',
    group: '실린더 · 피스톤',
    partNos: '#14, #15, #16',
    codes: 'JN65S-P-P001 · JN65S-P-P002 · JN65S-P-003',
    desc: '고강도 특수강 원형 드라이버 블레이드가 일체 결합된 피스톤 어셈블리입니다. 32~65mm 코일 못 머리를 정중앙에서 타격합니다.'
  },
  bumper: {
    title: '우레탄 범퍼 & 서플라이 홀 실',
    group: '실린더 · 피스톤',
    partNos: '#21, #22',
    codes: 'JN65S-A-003 · JN65S-A-007',
    desc: '연속 타정 시 피스톤 하강 충격을 효과적으로 흡수해 바디 피로와 작업자 손목 반동을 줄이는 고탄성 충격 흡수 범퍼입니다.'
  },
  body: {
    title: '알루미늄 다이캐스트 바디 (14° 경사형)',
    group: '바디 · 그립 · 엔드캡',
    partNos: '#25, #53 ~ #57',
    codes: 'JN65S-B-001 · JN65S-M-017',
    desc: '2.1kg 초경량 밸런스로 설계된 알루미늄 다이캐스트 바디입니다. 측면의 대형 적색 JITOOL 양각 로고와 대용량 에어 챔버 핸들이 일체화되어 있습니다.'
  },
  grip: {
    title: '인체공학 논슬립 러버 그립',
    group: '바디 · 그립 · 엔드캡',
    partNos: '#24',
    codes: 'CT64R3-B-004',
    desc: '외장 사이딩·지붕 작업 등 고소 및 장시간 연타 작업에서도 미끄럼과 진동을 최소화하는 고밀도 러버 그립입니다.'
  },
  endCap: {
    title: '엔드 캡 & 기밀 오링',
    group: '바디 · 그립 · 엔드캡',
    partNos: '#26, #27',
    codes: 'JN45-B-002 · JN45-B-003',
    desc: '손잡이 후단 에어 챔버를 밀폐하며 1/4" NPT 에어 플러그가 직결되는 알루미늄 엔드 캡입니다.'
  },
  airPlug: {
    title: '1/4" NPT 에어 플러그 & 방진 캡',
    group: '바디 · 그립 · 엔드캡',
    partNos: '#28, #29',
    codes: 'CT64-B-005 · CT64-B-006',
    desc: '5.0~8.0 kgf/cm² 압축공기 라인을 연결하는 고속 커플러 플러그(#29)와 이물질 유입 방지용 고무 플러그 캡(#28)입니다.'
  },
  trigger: {
    title: '레드 겉 방아쇠 & 속 방아쇠',
    group: '방아쇠 · 밸브 · 뎁스',
    partNos: '#49 ~ #52',
    codes: 'FN3490-T-001 · JN65S-T-002 · FN2190-T-008',
    desc: '단타 및 연속 타정(컨택트 파이어)을 모두 지원하는 시그니처 레드 컬러 이중 방아쇠 메커니즘입니다.'
  },
  triggerValve: {
    title: '카트리지형 파일럿 밸브 세트',
    group: '방아쇠 · 밸브 · 뎁스',
    partNos: '#30 ~ #42',
    codes: 'NV2-V-P001 · NV2-V-003 · NV2-V-007',
    desc: '방아쇠 조작 시 파일럿 에어를 제어해 메인 헤드 밸브를 고속 개방하는 정밀 카트리지 밸브 어셈블리입니다.'
  },
  depthDial: {
    title: '공구리스 레드 뎁스 다이얼 (깊이 조절)',
    group: '방아쇠 · 밸브 · 뎁스',
    partNos: '#43 ~ #48',
    codes: 'JN65S-S-007 · JN65S-S-003 · JN65S-S-004',
    desc: '에어 압력을 바꿀 필요 없이 붉은 다이얼 회전만으로 목재·시멘트 사이딩 두께에 맞게 못 박힘 깊이를 미세 조절합니다.'
  },
  nose: {
    title: '경화강 노즈 & 더스트 커버 / 프로텍터',
    group: '노즈 · 도어 · 피드폴',
    partNos: '#23, #58 ~ #62, #64, #73',
    codes: 'JN65S-G-001 · JN65S-S-010 · JN65S-S-011',
    desc: '연결못 이송 가이드와 사출 통로를 구성하는 고강도 열처리 노즈(#64) 및 작업 중 칩·와이어 비산을 막는 프로텍터(#61)·더스트 커버(#23)입니다.'
  },
  door: {
    title: '원터치 퀵-오픈 도어 & 체크폴',
    group: '노즈 · 도어 · 피드폴',
    partNos: '#79 ~ #91',
    codes: 'JN65S-G-002 · JN100C-G-010 · JN65S-G-007',
    desc: '도어 래치(#83)를 밀어올려 간편하게 개방할 수 있는 전면 도어(#81)입니다. 코일 못 장전과 잼(Jam) 제거가 매우 신속합니다.'
  },
  feedPawl: {
    title: '공압 피드 피스톤 & 피드폴 이송장치',
    group: '노즈 · 도어 · 피드폴',
    partNos: '#65 ~ #72, #92 ~ #94',
    codes: 'JN65S-G-012 · JN65S-G-004 · JN65S-G-017',
    desc: '타정 직후 압축공기로 피드 피스톤(#67)을 왕복시켜 코일 못을 한 발씩 노즈 사출구로 정확하게 당겨 공급하는 자동 이송장치입니다.'
  },
  contactArm: {
    title: '콘텍트 암 (접촉식 안전장치)',
    group: '노즈 · 도어 · 피드폴',
    partNos: '#75 ~ #78',
    codes: 'JN65S-S-001 · JN65S-S-006',
    desc: '노즈 선단이 작업면에 밀착될 때만 방아쇠 작동을 허용하는 안전장치이며 뎁스 다이얼과 연동해 타정 깊이를 결정합니다.'
  },
  noMarPad: {
    title: '탈부착 옐로우 노 마 패드 (No-Mar Pad)',
    group: '노즈 · 도어 · 피드폴',
    partNos: '#102',
    codes: 'JN65S-S-013',
    desc: '콘텍트 암 선단에 끼워 사이딩·데크 등 마감재 표면에 금속 흠집이 남는 것을 완벽히 방지하는 보호 패드입니다.'
  },
  magazine: {
    title: '15° 원통형 드럼 코일 매거진 바디',
    group: '코일 매거진 · 플렛폼',
    partNos: '#63, #74, #100, #101',
    codes: 'JN65S-M-001 · JN70C-M-007',
    desc: '15° 와이어/플라스틱 시트 코일 못 1롤(200~300발)을 수납하는 내충격 엔지니어링 폴리머 드럼 하우징입니다.'
  },
  magCover: {
    title: '측면 개폐식 매거진 커버 (JN65S 데칼)',
    group: '코일 매거진 · 플렛폼',
    partNos: '#95',
    codes: 'JN65S-M-002',
    desc: '도어 개방 후 뒤로 활짝 돌려 열어 코일 못을 빠르게 장전하는 반투명 스모크/다크 드럼 커버입니다.'
  },
  platform: {
    title: '4단계 높이 조절 코일 플렛폼 & 15° 코일 못',
    group: '코일 매거진 · 플렛폼',
    partNos: '#96 ~ #99',
    codes: 'JN65S-M-003 · JN70C-M-009 · JN65S-M-016',
    desc: '사용 못 길이(32~65mm)에 맞춰 당겨 돌리면 4단계(Step 1~4)로 높이가 조절되는 원형 코일 못 지지 플렛폼입니다.'
  }
};

// 3D Part Number Callouts (local to each sub-assembly so they track exploded view & animations)
export const PART_CALLOUTS = [
  // Exterior white pins
  { no: 3,   meshId: 'cap',        partKey: 'cap',        anchor: [-0.88, 2.74,  0.10], offset: [ 0.24,  0.22,  0.08], interior: false },
  { no: 6,   meshId: 'cap',        partKey: 'cap',        anchor: [-1.06, 2.48,  0.16], offset: [-0.36,  0.18,  0.08], interior: false },
  { no: 25,  meshId: 'body',       partKey: 'body',       anchor: [-0.84, 1.80,  0.34], offset: [-0.42,  0.08,  0.16], interior: false },
  { no: 24,  meshId: 'grip',       partKey: 'grip',       anchor: [ 0.16, 1.98,  0.16], offset: [ 0.04,  0.32,  0.10], interior: false },
  { no: 27,  meshId: 'endCap',     partKey: 'endCap',     anchor: [ 0.94, 1.84,  0.14], offset: [ 0.22,  0.34,  0.08], interior: false },
  { no: 29,  meshId: 'airPlug',    partKey: 'airPlug',    anchor: [ 1.32, 1.80,  0.00], offset: [ 0.34,  0.16,  0.06], interior: false },
  { no: 50,  meshId: 'trigger',    partKey: 'trigger',    anchor: [-0.32, 1.56,  0.10], offset: [ 0.26,  0.06,  0.22], interior: false },
  { no: 47,  meshId: 'depthDial',  partKey: 'depthDial',  anchor: [-0.52, 1.24,  0.22], offset: [-0.14,  0.14,  0.34], interior: false },
  { no: 64,  meshId: 'nose',       partKey: 'nose',       anchor: [-0.94, 0.92,  0.18], offset: [-0.40,  0.10,  0.14], interior: false },
  { no: 81,  meshId: 'door',       partKey: 'door',       anchor: [-0.98, 0.62,  0.22], offset: [-0.42, -0.02,  0.16], interior: false },
  { no: 77,  meshId: 'contactArm', partKey: 'contactArm', anchor: [-1.14, 0.34,  0.08], offset: [-0.34, -0.18,  0.12], interior: false },
  { no: 102, meshId: 'noMarPad',   partKey: 'noMarPad',   anchor: [-1.18, 0.18,  0.06], offset: [ 0.20, -0.16,  0.20], interior: false },
  { no: 95,  meshId: 'magCover',   partKey: 'magCover',   anchor: [ 0.44, 0.98,  0.56], offset: [ 0.42,  0.20,  0.16], interior: false },
  { no: 100, meshId: 'magazine',   partKey: 'magazine',   anchor: [ 0.34, 0.56,  0.44], offset: [ 0.36, -0.24,  0.14], interior: false },

  // Interior cyan pins (shown in Cutaway, X-Ray, Wireframe, or Explode >= 15%)
  { no: 11,  meshId: 'headValve',    partKey: 'headValve',    anchor: [-0.88, 2.26,  0.04], offset: [ 0.34,  0.16,  0.16], interior: true },
  { no: 17,  meshId: 'cylinder',     partKey: 'cylinder',     anchor: [-0.78, 1.82,  0.12], offset: [ 0.34,  0.10,  0.20], interior: true },
  { no: 15,  meshId: 'piston',       partKey: 'piston',       anchor: [-0.82, 1.48,  0.06], offset: [-0.36, -0.02,  0.20], interior: true },
  { no: 22,  meshId: 'bumper',       partKey: 'bumper',       anchor: [-0.74, 1.18,  0.08], offset: [-0.34, -0.10,  0.18], interior: true },
  { no: 30,  meshId: 'triggerValve', partKey: 'triggerValve', anchor: [-0.38, 1.72,  0.08], offset: [ 0.24, -0.08,  0.28], interior: true },
  { no: 99,  meshId: 'platform',     partKey: 'platform',     anchor: [ 0.28, 0.72,  0.16], offset: [ 0.16, -0.32,  0.34], interior: true },
  { no: 93,  meshId: 'feedPawl',     partKey: 'feedPawl',     anchor: [-0.54, 0.86,  0.26], offset: [-0.10, -0.26,  0.32], interior: true }
];
