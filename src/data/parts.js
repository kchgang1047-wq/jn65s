// Official JITOOL JS2228 (OD16mm 난방용 PB 파이프 고정용 스테플러)
// Transcribed from official Part List & Exploded Diagram (개정일: 2026/08/19)

export const JS2228_SPECS = {
  model: 'JS2228',
  subtitle: 'OD16mm 난방용 PB 파이프 고정용 에어 스테플러',
  brand: 'JITOOL (제일타카)',
  revision: '2026.08.19',
  powerType: '압축공기식 (Pneumatic)',
  targetPipe: 'OD16mm 난방용 PB (폴리부틸렌) 파이프',
  stapleCrown: '22mm 와이드 크라운 (PB 파이프 전용 아치형)',
  stapleLength: '28mm (단열재 관통 고정)',
  operatingPressure: '5.0 ~ 7.5 kg/cm² (70 ~ 105 PSI)',
  magazineCapacity: '100 Staples (탑 로딩 힌지 커버)',
  depthControl: '다이얼식 타정 깊이 조절 장치 (뎁스 다이얼)',
  safetySystem: '콘텍트 풋 안전장치 + 락 스위치 세이프티 바',
  applications: [
    '바닥 난방용 OD16mm PB 파이프 단열재 고정',
    '엑셀/PB 배관 U클립 대체 고속 시공',
    '건축 바닥 난방(온돌) 배관 설비 작업',
    '단열보드(아이소핑크 등) 위 배관 직선·곡선 고정'
  ]
};

export const ASSEMBLY_GROUPS = [
  { id: 'all', label: '전체 부품 (90)', color: '#94a3b8' },
  { id: 'cap', label: '헤드 캡 · 밸브', color: '#e1262e' },
  { id: 'cylinder', label: '실린더 · 피스톤', color: '#38bdf8' },
  { id: 'body', label: '바디 · 그립 · 엔드캡', color: '#cbd5e1' },
  { id: 'trigger', label: '방아쇠 · 밸브세트', color: '#f59e0b' },
  { id: 'nose', label: 'PB 노즈 · 뎁스조절', color: '#a855f7' },
  { id: 'magazine', label: '매거진 · 푸셔 · 레치', color: '#22c55e' }
];

// Official 90 BOM items (No. 1~92; No. 34 and No. 60 are unused in official sheet)
export const BOM_PARTS = [
  { no: 1, name: '볼트 (M5x25L)', code: 'Z-05-250', qty: 5, group: 'cap', meshId: 'cap' },
  { no: 2, name: '캡', code: 'JPS50-C-001', qty: 1, group: 'cap', meshId: 'cap' },
  { no: 3, name: '개스킷', code: 'JPS50-C-002', qty: 1, group: 'cap', meshId: 'cap' },
  { no: 4, name: '배기 실', code: 'JNS50-H-007', qty: 1, group: 'cap', meshId: 'headValve' },
  { no: 5, name: '헤드 밸브 가이드', code: 'JNS50-H-002', qty: 1, group: 'cap', meshId: 'headValve' },
  { no: 6, name: '헤드 밸브 오링 (아웃) (AP48)', code: 'JNS50-H-004', qty: 2, group: 'cap', meshId: 'headValve' },
  { no: 7, name: '헤드 밸브 스프링', code: 'JNS50-H-006', qty: 1, group: 'cap', meshId: 'headValve' },
  { no: 8, name: '플런저 캡 오링 (AP20)', code: 'CT64-V-011', qty: 1, group: 'cap', meshId: 'headValve' },
  { no: 9, name: '헤드 밸브', code: 'JNS50-H-001', qty: 1, group: 'cap', meshId: 'headValve' },

  { no: 10, name: '실린더 실', code: 'JPS50-A-004', qty: 1, group: 'cylinder', meshId: 'cylinder' },
  { no: 11, name: '실린더', code: 'JPS50-A-001', qty: 1, group: 'cylinder', meshId: 'cylinder' },
  { no: 12, name: '피스톤 세트', code: 'JS2228-P-P001', qty: 1, group: 'cylinder', meshId: 'piston' },
  { no: 13, name: '피스톤 오링', code: 'JN50C-P-003', qty: 1, group: 'cylinder', meshId: 'piston' },
  { no: 14, name: '피스톤 어셈블리', code: 'JS2228-P-P002', qty: 1, group: 'cylinder', meshId: 'piston' },
  { no: 15, name: '실린더 오링', code: 'JNS45-A-005', qty: 1, group: 'cylinder', meshId: 'cylinder' },
  { no: 16, name: '실린더 가이드', code: 'JPS50-A-002', qty: 1, group: 'cylinder', meshId: 'cylinder' },
  { no: 17, name: '실린더 가이드 오링', code: 'JPS38R-A-006', qty: 1, group: 'cylinder', meshId: 'cylinder' },
  { no: 18, name: '서플라이 홀 실', code: 'JPS50-A-007', qty: 1, group: 'cylinder', meshId: 'bumper' },
  { no: 19, name: '범퍼', code: 'JPS50-A-003', qty: 1, group: 'cylinder', meshId: 'bumper' },

  { no: 20, name: '바디', code: 'JPS50-B-001', qty: 1, group: 'body', meshId: 'body' },
  { no: 21, name: '그립', code: 'JPS50-B-004', qty: 1, group: 'body', meshId: 'grip' },
  { no: 22, name: '락 너트 (for M5)', code: 'NN-05', qty: 1, group: 'body', meshId: 'endCap' },
  { no: 23, name: '개스킷', code: 'JPS50-B-003', qty: 1, group: 'body', meshId: 'endCap' },
  { no: 24, name: '엔드 캡', code: 'JPS50-B-002', qty: 1, group: 'body', meshId: 'endCap' },
  { no: 25, name: '볼트 (M5x20L)', code: 'ZN-05-200', qty: 3, group: 'body', meshId: 'endCap' },
  { no: 26, name: '플러그 캡', code: 'CT64-B-006', qty: 1, group: 'body', meshId: 'airPlug' },
  { no: 27, name: '에어 플러그', code: 'CT64-B-005', qty: 1, group: 'body', meshId: 'airPlug' },
  { no: 28, name: '홀더', code: 'JPS50-L-004', qty: 1, group: 'body', meshId: 'endCap' },
  { no: 29, name: '부싱', code: 'JPS50-L-003', qty: 1, group: 'body', meshId: 'endCap' },
  { no: 30, name: '롤핀 (Ø4x24L)', code: 'R-40-240', qty: 2, group: 'body', meshId: 'endCap' },

  { no: 31, name: '세이프티 바', code: 'JLS38N-T-003', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 32, name: '핀 스토퍼 오링', code: 'CT64-M-008', qty: 2, group: 'trigger', meshId: 'trigger' },
  { no: 33, name: '롤핀 (Ø3x30L)', code: 'R-30-300', qty: 2, group: 'trigger', meshId: 'trigger' },
  { no: 35, name: '락 스위치 스프링', code: 'JLS38N-T-005', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 36, name: '세이프티 바 캡', code: 'JLS38N-T-004', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 37, name: '겉 방아쇠 (흑색)', code: 'JPS50-T-010', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 38, name: '속 방아쇠', code: 'JPS50-T-007', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 39, name: '방아쇠 스프링', code: '1013-T-006', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 40, name: '롤핀 (Ø2.5x16L)', code: 'R-25-160', qty: 1, group: 'trigger', meshId: 'trigger' },
  { no: 41, name: '방아쇠 핀', code: 'JCN55-T-008', qty: 2, group: 'trigger', meshId: 'trigger' },

  { no: 42, name: '하우징', code: 'JPS50-S-003', qty: 1, group: 'nose', meshId: 'depthDial' },
  { no: 43, name: '노즐', code: 'JS2228-A-108', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 44, name: '스프링 (커넥터)', code: 'JPS50-S-010', qty: 1, group: 'nose', meshId: 'depthDial' },
  { no: 45, name: '커넥터', code: 'JPS50-S-008', qty: 1, group: 'nose', meshId: 'depthDial' },
  { no: 46, name: '뎁스 다이얼 세트', code: 'JPS50-S-P003', qty: 1, group: 'nose', meshId: 'depthDial' },
  { no: 47, name: '콘텍트 암 세트', code: 'JPS50-S-P002', qty: 1, group: 'nose', meshId: 'contactFoot' },
  { no: 48, name: '이링 (Ø3)', code: 'E-030', qty: 1, group: 'nose', meshId: 'contactFoot' },
  { no: 49, name: '콘텍트 풋', code: 'JS2228-S-002', qty: 1, group: 'nose', meshId: 'contactFoot' },
  { no: 50, name: '사이드 커버', code: 'JPS50-S-009', qty: 1, group: 'nose', meshId: 'depthDial' },
  { no: 51, name: '가이드 플레이트', code: 'JS2228-G-003', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 52, name: '락 너트 (for M6)', code: 'NN-06', qty: 2, group: 'nose', meshId: 'noseCover' },
  { no: 53, name: '커버 부싱', code: 'JPS50-G-007', qty: 2, group: 'nose', meshId: 'noseCover' },
  { no: 54, name: '가이드 커버', code: 'JPS50-G-006', qty: 1, group: 'nose', meshId: 'noseCover' },
  { no: 55, name: '볼트 (M6x30L)', code: 'ZN-06-300', qty: 2, group: 'nose', meshId: 'noseCover' },
  { no: 56, name: '드라이버 가이드 세트', code: 'JS2228-G-P002', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 57, name: '볼트 (M5x16L)', code: 'Z-05-160', qty: 6, group: 'nose', meshId: 'nose' },
  { no: 58, name: '바텀 가이드', code: 'JS2228-G-002', qty: 1, group: 'nose', meshId: 'nose' },
  { no: 59, name: '롤핀 (Ø3x10L)', code: 'R-30-100', qty: 2, group: 'nose', meshId: 'nose' },

  { no: 61, name: '매거진', code: 'JS2228-M-001', qty: 1, group: 'magazine', meshId: 'magazine' },
  { no: 62, name: '매거진 서포트', code: 'JS2228-M-008', qty: 1, group: 'magazine', meshId: 'magazine' },
  { no: 63, name: '푸셔', code: 'JS2228-M-003', qty: 1, group: 'magazine', meshId: 'pusher' },
  { no: 64, name: '푸셔 스프링', code: 'TRS25S-M-005', qty: 1, group: 'magazine', meshId: 'pusher' },
  { no: 65, name: '푸셔 스토퍼', code: 'S95016-M-010', qty: 1, group: 'magazine', meshId: 'magazine' },
  { no: 66, name: '푸셔 스토퍼 스프링', code: '951-M-011', qty: 1, group: 'magazine', meshId: 'magazine' },
  { no: 67, name: '스토퍼 실', code: '951-M-008', qty: 1, group: 'magazine', meshId: 'magazine' },
  { no: 68, name: '레치 샤프트', code: 'JPS50-L-007', qty: 1, group: 'magazine', meshId: 'latch' },
  { no: 69, name: '레치 프레임', code: 'JS2228-L-001', qty: 1, group: 'magazine', meshId: 'latch' },
  { no: 70, name: '스프링 (레치)', code: 'JPS50-L-005', qty: 1, group: 'magazine', meshId: 'latch' },
  { no: 71, name: '부싱 (레치)', code: 'JPS50-L-006', qty: 1, group: 'magazine', meshId: 'latch' },
  { no: 72, name: '레치', code: 'JPS50-L-002', qty: 1, group: 'magazine', meshId: 'latch' },
  { no: 73, name: '롤핀 (Ø3x14L)', code: 'R-30-140', qty: 1, group: 'magazine', meshId: 'latch' },

  { no: 74, name: '밸브 세트', code: 'JCN55-V-P001', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 75, name: '방아쇠 밸브 게이지 오링', code: 'S80/16-V-004', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 76, name: '스페이서', code: 'JCN55-V-002', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 77, name: '방아쇠 밸브 하우징 오링 (소)', code: '1013-V-011', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 78, name: '방아쇠 밸브 하우징', code: 'JCN70-V-003', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 79, name: '방아쇠 밸브 하우징 오링(대)', code: 'JCN70-V-011', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 80, name: '파일럿 밸브 오링 (상)', code: 'NV-V-004', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 81, name: '파일럿 밸브', code: 'JCN70-V-007', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 82, name: '파일럿 밸브 오링 (중)', code: 'CT64-V-005', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 83, name: '파일럿 밸브 오링 (하)', code: 'JCN70-V-006', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 84, name: '방아쇠 밸브 스템 스프링', code: 'JCN70-V-009', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 85, name: '방아쇠 밸브 스템', code: 'JCN70-V-010', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 86, name: '방아쇠 밸브 스템 오링', code: 'JCN70-V-008', qty: 2, group: 'trigger', meshId: 'triggerValve' },
  { no: 87, name: '방아쇠 밸브 캡', code: 'JCN70-V-012', qty: 1, group: 'trigger', meshId: 'triggerValve' },
  { no: 88, name: '핀 (Ø3 x 14.2L)', code: 'NV-V-013', qty: 2, group: 'trigger', meshId: 'triggerValve' },

  { no: 89, name: '스프링 (콘텍트 풋)', code: 'JPS50-S-011', qty: 1, group: 'nose', meshId: 'contactFoot' },
  { no: 90, name: '핀 (매거진 커버)', code: 'JPS50-M-004', qty: 2, group: 'magazine', meshId: 'magCover' },
  { no: 91, name: '매거진 커버', code: 'JPS50-M-002', qty: 1, group: 'magazine', meshId: 'magCover' },
  { no: 92, name: '스프링 (매거진 커버)', code: 'JPS50-M-006', qty: 1, group: 'magazine', meshId: 'magCover' }
];

// Detailed metadata shown in the Inspector HUD when a 3D mesh or callout is clicked
export const MESH_INFO = {
  cap: {
    title: '헤드 캡 어셈블리 (Cap)',
    group: '헤드 캡 · 밸브',
    partNos: '#1, #2, #3',
    codes: 'JPS50-C-001 · JPS50-C-002 · Z-05-250',
    desc: '실린더 상단을 밀폐하는 크림슨 레드 다이캐스트 헤드 캡입니다. 4개의 M5×25L 육각 렌치 볼트(#1)와 개스킷(#3)으로 고압 에어를 기밀 유지하며 상부 배기구를 통해 타정 배기를 배출합니다.'
  },
  headValve: {
    title: '헤드 밸브 & 스프링 세트',
    group: '헤드 캡 · 밸브',
    partNos: '#4, #5, #6, #7, #8, #9',
    codes: 'JNS50-H-001 · JNS50-H-002 · JNS50-H-006',
    desc: '방아쇠 조작 시 파일럿 압력 변화에 즉각 반응하여 실린더 상부로 압축공기를 일시에 개방하는 고속 메인 헤드 밸브 어셈블리입니다.'
  },
  cylinder: {
    title: '실린더 & 실린더 가이드',
    group: '실린더 · 피스톤',
    partNos: '#10, #11, #15, #16, #17',
    codes: 'JPS50-A-001 · JPS50-A-002 · JPS50-A-004',
    desc: '정밀 가공된 경질 알루미늄 실린더 슬리브(#11)와 복귀 에어 챔버를 구성하는 실린더 가이드(#16)입니다. 피스톤의 고속 왕복과 리턴 에어를 제어합니다.'
  },
  piston: {
    title: '피스톤 세트 & 22mm 와이드 드라이버 블레이드',
    group: '실린더 · 피스톤',
    partNos: '#12, #13, #14',
    codes: 'JS2228-P-P001 · JS2228-P-P002 · JN50C-P-003',
    desc: '압축공기 에너지를 타정력으로 전환하는 피스톤과 JS2228 전용 22mm 광폭 스테플 드라이버 블레이드입니다. 단열재 위로 PB 파이프를 감싸는 넓은 스테플을 흔들림 없이 타정합니다.'
  },
  bumper: {
    title: '우레탄 범퍼 & 서플라이 홀 실',
    group: '실린더 · 피스톤',
    partNos: '#18, #19',
    codes: 'JPS50-A-003 · JPS50-A-007',
    desc: '타정 행정 최하단에서 피스톤의 잔여 충격 에너지를 흡수하여 바디 파손과 반동을 최소화하는 고내구성 우레탄 충격 흡수 범퍼입니다.'
  },
  body: {
    title: '알루미늄 다이캐스트 바디',
    group: '바디 · 그립 · 엔드캡',
    partNos: '#20',
    codes: 'JPS50-B-001',
    desc: '경량 고강성 알루미늄 합금 일체형 메인 하우징입니다. 손잡이 내부 전체가 대용량 압축공기 저장 챔버(에어 탱크) 역할을 겸해 연속 타정 시에도 일정한 타정 파워를 유지합니다.'
  },
  grip: {
    title: '인체공학 논슬립 러버 그립',
    group: '바디 · 그립 · 엔드캡',
    partNos: '#21',
    codes: 'JPS50-B-004',
    desc: '장시간 바닥 난방 배관 시공 시 손목 피로와 진동을 줄여주며, 습기나 장갑 착용 상태에서도 미끄러지지 않는 미세 홈 패턴 엘라스토머 그립입니다.'
  },
  endCap: {
    title: '엔드 캡 & 매거진 연결 브라켓',
    group: '바디 · 그립 · 엔드캡',
    partNos: '#22, #23, #24, #25, #28, #29, #30',
    codes: 'JPS50-B-002 · JPS50-B-003 · JPS50-L-004',
    desc: '손잡이 후면을 밀폐함과 동시에 하단 매거진 레치 어셈블리를 견고하게 지지하는 일체형 알루미늄 엔드 캡입니다.'
  },
  airPlug: {
    title: '에어 플러그 & 방진 플러그 캡',
    group: '바디 · 그립 · 엔드캡',
    partNos: '#26, #27',
    codes: 'CT64-B-005 · CT64-B-006',
    desc: '콤프레샤 에어 호스 커플러와 직결되는 1/4" 고속 에어 플러그(#27)와 미사용 시 이물질 유입을 차단하는 고무 방진 캡(#26)입니다.'
  },
  trigger: {
    title: '이중 방아쇠 & 세이프티 바',
    group: '방아쇠 · 밸브세트',
    partNos: '#31~#33, #35~#41',
    codes: 'JPS50-T-010 · JPS50-T-007 · JLS38N-T-003',
    desc: '흑색 겉 방아쇠(#37)와 속 방아쇠(#38), 그리고 오발을 방지하는 락 스위치 세이프티 바(#31, #36)로 구성된 인체공학 트리거 유닛입니다.'
  },
  triggerValve: {
    title: '방아쇠 파일럿 밸브 세트',
    group: '방아쇠 · 밸브세트',
    partNos: '#74 (#75~#88)',
    codes: 'JCN55-V-P001 · JCN70-V-003 · JCN70-V-007',
    desc: '방아쇠 조작을 미세 파일럿 공기압 신호로 변환하여 상부 헤드 밸브를 순간 개방시키는 정밀 카트리지형 에어 밸브 어셈블리입니다.'
  },
  nose: {
    title: 'PB 파이프 전용 아치형 드라이버 가이드 노즈',
    group: 'PB 노즈 · 뎁스조절',
    partNos: '#43, #51, #56, #57, #58, #59',
    codes: 'JS2228-G-P002 · JS2228-G-002 · JS2228-G-003',
    desc: 'JS2228의 핵심 특허 구조인 OD16mm 반원형 파이프 안착 아치를 갖춘 강철 노즈입니다. 난방용 PB 파이프를 정확히 중앙에 감싸 파이프 손상 없이 양측으로 스테플을 타정합니다.'
  },
  noseCover: {
    title: '전면 가이드 커버 & 체결 볼트',
    group: 'PB 노즈 · 뎁스조절',
    partNos: '#52, #53, #54, #55',
    codes: 'JPS50-G-006 · JPS50-G-007 · ZN-06-300',
    desc: '드라이버 가이드 전면을 보호하고 스테플 걸림 시 정비성을 제공하는 고강도 전면 가이드 커버(#54)입니다.'
  },
  depthDial: {
    title: '뎁스 다이얼(깊이 조절) & 하우징',
    group: 'PB 노즈 · 뎁스조절',
    partNos: '#42, #44, #45, #46, #50',
    codes: 'JPS50-S-P003 · JPS50-S-003 · JPS50-S-009',
    desc: '공구 없이 다이얼 회전만으로 스테플 박힘 깊이를 정밀하게 조절하는 뎁스 다이얼(#46)입니다. PB 파이프를 누르지 않으면서 견고하게 고정되도록 타정 깊이를 미세 세팅합니다.'
  },
  contactFoot: {
    title: '콘텍트 풋 & 콘텍트 암 안전장치',
    group: 'PB 노즈 · 뎁스조절',
    partNos: '#47, #48, #49, #89',
    codes: 'JS2228-S-002 · JPS50-S-P002 · JPS50-S-011',
    desc: '노즈 선단이 작업면(단열재 바닥)에 정확히 밀착될 때만 상승하여 방아쇠 잠금을 해제하는 접촉식 안전장치입니다.'
  },
  magazine: {
    title: '22mm 광폭 알루미늄 매거진',
    group: '매거진 · 푸셔 · 레치',
    partNos: '#61, #62, #65, #66, #67',
    codes: 'JS2228-M-001 · JS2228-M-008 · S95016-M-010',
    desc: '22mm 와이드 크라운 스테플 100발을 수납하는 경질 아노다이징 압출 알루미늄 레일과 하부 서포트 브라켓(#62)입니다.'
  },
  magCover: {
    title: '잔량 확인창 힌지 매거진 커버',
    group: '매거진 · 푸셔 · 레치',
    partNos: '#90, #91, #92',
    codes: 'JPS50-M-002 · JPS50-M-004 · JPS50-M-006',
    desc: '4개의 사선형 잔량 확인 슬롯이 타공된 탑-로딩 힌지 커버입니다. 레치를 눌러 위로 열어 스테플을 신속하게 장전할 수 있습니다.'
  },
  pusher: {
    title: '스테플 푸셔 & 정하중 코일 스프링',
    group: '매거진 · 푸셔 · 레치',
    partNos: '#63, #64',
    codes: 'JS2228-M-003 · TRS25S-M-005',
    desc: '마지막 1발까지 일정한 탄성력으로 와이드 스테플을 노즈 사출구로 밀어 공급하는 푸셔 블록과 태엽형 푸셔 스프링입니다.'
  },
  latch: {
    title: '원터치 퀵-릴리즈 레치 어셈블리',
    group: '매거진 · 푸셔 · 레치',
    partNos: '#68, #69, #70, #71, #72, #73',
    codes: 'JS2228-L-001 · JPS50-L-002 · JPS50-L-005',
    desc: '한 손가락 조작만으로 매거진 커버 잠금을 해제하고 견고하게 재체결하는 후면 레치 레버 어셈블리입니다.'
  }
};

// 3D Part Number Callout Pins (exterior = white pins, interior = cyan pins)
// Anchor coordinates are in the local space of their parent sub-assembly so they track exploded view smoothly!
export const PART_CALLOUTS = [
  // Exterior callouts (always visible when callouts are ON)
  { no: 2,  meshId: 'cap',         partKey: 'cap',         anchor: [-1.02, 2.66,  0.16], offset: [-0.36,  0.14,  0.10], interior: false },
  { no: 1,  meshId: 'cap',         partKey: 'cap',         anchor: [-0.74, 2.58,  0.24], offset: [ 0.24,  0.22,  0.10], interior: false },
  { no: 20, meshId: 'body',        partKey: 'body',        anchor: [-1.02, 1.78,  0.38], offset: [-0.38,  0.04,  0.18], interior: false },
  { no: 21, meshId: 'grip',        partKey: 'grip',        anchor: [ 0.24, 1.98,  0.16], offset: [ 0.04,  0.30,  0.10], interior: false },
  { no: 24, meshId: 'endCap',      partKey: 'endCap',      anchor: [ 1.15, 1.88,  0.18], offset: [ 0.14,  0.34,  0.10], interior: false },
  { no: 27, meshId: 'airPlug',     partKey: 'airPlug',     anchor: [ 1.50, 2.04,  0.00], offset: [ 0.28,  0.18,  0.06], interior: false },
  { no: 37, meshId: 'trigger',     partKey: 'trigger',     anchor: [-0.46, 1.48,  0.10], offset: [ 0.24, -0.14,  0.22], interior: false },
  { no: 46, meshId: 'depthDial',   partKey: 'depthDial',   anchor: [-0.74, 0.92,  0.22], offset: [-0.08,  0.26,  0.24], interior: false },
  { no: 49, meshId: 'contactFoot', partKey: 'contactFoot', anchor: [-0.88, 0.44,  0.20], offset: [ 0.24, -0.18,  0.22], interior: false },
  { no: 54, meshId: 'noseCover',   partKey: 'noseCover',   anchor: [-1.22, 0.68,  0.08], offset: [-0.34,  0.08,  0.12], interior: false },
  { no: 56, meshId: 'nose',        partKey: 'nose',        anchor: [-1.04, 0.30,  0.14], offset: [-0.34, -0.16,  0.14], interior: false },
  { no: 91, meshId: 'magCover',    partKey: 'magCover',    anchor: [ 0.16, 1.00,  0.15], offset: [ 0.04,  0.24,  0.22], interior: false },
  { no: 61, meshId: 'magazine',    partKey: 'magazine',    anchor: [ 0.30, 0.78,  0.16], offset: [ 0.12, -0.28,  0.16], interior: false },
  { no: 72, meshId: 'latch',       partKey: 'latch',       anchor: [ 1.34, 1.14,  0.06], offset: [ 0.26, -0.18,  0.10], interior: false },

  // Interior callouts (auto-revealed in Cutaway, X-Ray, or Explode >= 15%)
  { no: 9,  meshId: 'headValve',    partKey: 'headValve',    anchor: [-1.02, 2.38,  0.00], offset: [ 0.34,  0.18,  0.14], interior: true },
  { no: 11, meshId: 'cylinder',     partKey: 'cylinder',     anchor: [-1.02, 1.88,  0.12], offset: [ 0.36,  0.12,  0.18], interior: true },
  { no: 14, meshId: 'piston',       partKey: 'piston',       anchor: [-1.02, 1.54,  0.06], offset: [-0.38, -0.02,  0.18], interior: true },
  { no: 19, meshId: 'bumper',       partKey: 'bumper',       anchor: [-1.02, 1.16,  0.08], offset: [-0.38, -0.14,  0.16], interior: true },
  { no: 74, meshId: 'triggerValve', partKey: 'triggerValve', anchor: [-0.52, 1.66,  0.06], offset: [ 0.24, -0.02,  0.28], interior: true },
  { no: 63, meshId: 'pusher',       partKey: 'pusher',       anchor: [ 0.72, 0.96,  0.08], offset: [ 0.08, -0.26,  0.24], interior: true }
];
