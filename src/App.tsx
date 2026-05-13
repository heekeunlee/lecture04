import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Battery,
  CheckCircle2,
  CircuitBoard,
  Database,
  FileText,
  Filter,
  FlaskConical,
  Monitor,
  Quote,
  Sparkles,
  Target,
  TrendingUp,
  Wrench,
  Zap,
} from 'lucide-react';

// ── 학습 목표 ────────────────────────────────────────────────
const learningGoals = [
  {
    step: '학습목표 1',
    title: '데이터 오염의 3가지 유형을 구분',
    body: '결측치(Missing), 이상치(Outlier), 노이즈(Noise)가 현장 데이터에서 어떻게 발생하고 왜 문제가 되는지 설명할 수 있습니다.',
  },
  {
    step: '학습목표 2',
    title: '정제 알고리즘 선택 기준 이해',
    body: 'Z-score, IQR, 이동평균, 선형 보간 등 주요 알고리즘의 원리를 이해하고 공정 상황에 맞게 선택할 수 있습니다.',
  },
  {
    step: '학습목표 3',
    title: '바이브 코딩 작업지시서 작성',
    body: '반도체·디스플레이·2차전지 설비 센서 데이터를 정제하는 도구를 AI에게 의뢰할 수 있는 작업지시서를 완성합니다.',
  },
];

// ── 강의 흐름 ────────────────────────────────────────────────
const lessonFlow = [
  { time: '5분', label: '도입·문제 제시' },
  { time: '10분', label: '데이터 오염 유형' },
  { time: '12분', label: '정제 알고리즘' },
  { time: '8분', label: '현장 사례 3가지' },
  { time: '5분', label: '실습·정리' },
];

// ── 데이터 품질 문제 3종 ──────────────────────────────────────
const dataQualityTypes = [
  {
    type: 'missing',
    icon: Database,
    title: '결측치 (Missing Value)',
    definition: '센서 고장, 통신 단절, 공정 이벤트로 인해 데이터가 아예 기록되지 않은 구간',
    example: 'Time 10:22 → NaN\nTime 10:23 → NaN\nTime 10:24 → NaN',
    fieldImpact: '반도체: 챔버 압력 로그 2분 공백 → 레시피 이탈 여부 판단 불가\n디스플레이: TFT 두께 측정 누락 → 수율 모델 왜곡\n2차전지: 전해질 온도 NaN → SoC 계산 오류',
  },
  {
    type: 'outlier',
    icon: AlertTriangle,
    title: '이상치 (Outlier)',
    definition: '센서 오작동, 전기 잡음, 일시적 공정 이상으로 정상 범위를 크게 벗어난 단일 값',
    example: 'Temp (°C): 76.2 → 76.8 → 214.5 → 77.1',
    fieldImpact: '반도체: CVD 온도 이상값이 SPC 관리도를 오염 → 가짜 알람\n디스플레이: AOI 좌표 오류가 불량 히트맵 왜곡\n2차전지: 전압 스파이크가 SOH 예측 모델 오차 유발',
  },
  {
    type: 'noise',
    icon: Activity,
    title: '노이즈 (Sensor Noise)',
    definition: '전기 간섭, 센서 민감도, 환경 진동에 의해 정상 신호 위아래로 무작위 진동하는 잡음',
    example: 'Target 2.50μm → Readings: 2.51, 2.49, 2.53, 2.48, 2.52',
    fieldImpact: '반도체: 식각 율(Etch Rate) 노이즈 → 종점 판단 지연\n디스플레이: 광학 두께 진동 → 색재현율 검사 오판정\n2차전지: 전류 노이즈 → 충방전 효율 측정 오차',
  },
];

// ── 센서 원시 데이터 샘플 ─────────────────────────────────────
const rawSensorRows = [
  { time: '09:00', temp: 76.2, status: 'normal', displayVal: '76.2°C' },
  { time: '09:05', temp: 76.8, status: 'normal', displayVal: '76.8°C' },
  { time: '09:10', temp: null, status: 'missing', displayVal: 'NaN' },
  { time: '09:15', temp: null, status: 'missing', displayVal: 'NaN' },
  { time: '09:20', temp: 214.5, status: 'outlier', displayVal: '214.5°C' },
  { time: '09:25', temp: 77.4, status: 'normal', displayVal: '77.4°C' },
  { time: '09:30', temp: 78.9, status: 'noisy', displayVal: '78.9°C' },
  { time: '09:35', temp: 75.3, status: 'noisy', displayVal: '75.3°C' },
  { time: '09:40', temp: 77.1, status: 'noisy', displayVal: '77.1°C' },
  { time: '09:45', temp: 79.2, status: 'noisy', displayVal: '79.2°C' },
];

const cleanedSensorRows = [
  { time: '09:00', temp: 76.2, status: 'clean' },
  { time: '09:05', temp: 76.8, status: 'clean' },
  { time: '09:10', temp: 77.0, status: 'interpolated' },
  { time: '09:15', temp: 77.2, status: 'interpolated' },
  { time: '09:20', temp: 77.4, status: 'replaced' },
  { time: '09:25', temp: 77.4, status: 'clean' },
  { time: '09:30', temp: 77.7, status: 'smoothed' },
  { time: '09:35', temp: 77.1, status: 'smoothed' },
  { time: '09:40', temp: 77.3, status: 'smoothed' },
  { time: '09:45', temp: 77.6, status: 'smoothed' },
];

// ── 정제 알고리즘 ────────────────────────────────────────────
const algoCards = [
  {
    badge: 'zscore',
    title: 'Z-score 이상치 탐지',
    desc: '각 데이터 포인트가 평균에서 표준편차의 몇 배 떨어졌는지 계산합니다. |Z| > 3이면 이상치로 판정하며, 데이터가 정규분포를 따를 때 가장 효과적입니다.',
    formula: 'Z = (x - μ) / σ  →  |Z| > 3 이면 이상치',
    pros: ['계산이 단순하고 해석이 직관적', '정규분포 데이터에서 높은 정확도'],
    cons: ['비정규 분포에서는 오판정 가능', '이상치 자체가 평균/표준편차를 왜곡'],
    when: '반도체 CVD 온도, 디스플레이 증착 두께처럼 정규분포에 가까운 공정 파라미터에 적합',
  },
  {
    badge: 'iqr',
    title: 'IQR 방법 (사분범위)',
    desc: '데이터의 25%~75% 구간(IQR)을 기준으로 1.5배 벗어난 값을 이상치로 판정합니다. 분포 가정 없이 사용할 수 있어 강건성이 높습니다.',
    formula: 'IQR = Q3 - Q1\n이상치: x < Q1 - 1.5×IQR  또는  x > Q3 + 1.5×IQR',
    pros: ['분포 가정 불필요 (비모수적)', '극단값에 강건하고 배치 처리에 적합'],
    cons: ['소규모 데이터셋에서 과도한 탐지', '다변량 데이터에는 별도 확장 필요'],
    when: '2차전지 전압·전류처럼 분포가 불규칙하거나 공정 단계별로 분포가 바뀌는 데이터에 적합',
  },
  {
    badge: 'ma',
    title: '이동평균 스무딩',
    desc: '연속된 n개 데이터의 평균으로 각 시점의 값을 대체해 노이즈를 제거합니다. 윈도우 크기가 클수록 부드러워지지만 반응성이 떨어집니다.',
    formula: 'MA(t) = (x[t-n+1] + ... + x[t]) / n\n(보통 n = 5~20 사용)',
    pros: ['구현이 간단하고 실시간 적용 가능', '연속 센서 데이터 노이즈 제거에 탁월'],
    cons: ['윈도우 경계에서 신호 지연 발생', '급격한 공정 변화도 평활화될 수 있음'],
    when: '설비 온도·압력·유량처럼 완만하게 변화하는 연속형 센서 데이터의 노이즈 제거',
  },
  {
    badge: 'interp',
    title: '선형 보간 (결측치 처리)',
    desc: '결측 구간 양쪽의 알려진 값을 직선으로 연결해 빠진 값을 채웁니다. 짧은 결측 구간에서 물리적으로 타당한 추정값을 제공합니다.',
    formula: 'x(t) = x(t₁) + [x(t₂) - x(t₁)] × (t - t₁) / (t₂ - t₁)',
    pros: ['짧은 결측 구간에서 매우 자연스러운 보간', '계산 비용 최소, 실시간 처리 가능'],
    cons: ['긴 결측 구간에서 물리 현실과 괴리', '비선형 공정에서 오차 누적'],
    when: '통신 단절로 짧게 누락된 CVD·PVD 공정 파라미터 복원. 5분 이내 결측에 권장',
  },
];

// ── 산업별 사례 ───────────────────────────────────────────────
const industryCases = [
  {
    industry: 'semi',
    icon: CircuitBoard,
    title: '반도체 CVD 공정 - 온도 센서 데이터 정제',
    subtitle: 'CVD-01 챔버 온도 로그에서 결측치와 이상치를 정제해 막두께 수율 예측 정확도 향상',
    problems: [
      'PM(예방정비) 직후 2~5분간 온도 센서 NaN 발생 → 레시피 이탈 여부 판단 불가',
      '전기 잡음에 의한 순간 스파이크 값이 UCL 초과 → 가짜 OOC 알람 과다 발생',
      '노이즈로 인한 막두께 산포 예측 모델 R² 0.71 → 현장 적용 어려움',
      '데이터 오염 구간을 수작업으로 찾는 데 엔지니어 주당 4~6시간 소요',
    ],
    solutions: [
      '결측치: 5분 이내 선형 보간, 5분 초과는 앞뒤 Recipe 구간 평균으로 대체',
      '이상치: Z-score |Z| > 3.5 판정 → 이동평균(n=5) 값으로 교체',
      '노이즈: 5-point 이동평균 스무딩 후 UCL/LCL 재계산',
      '정제 파이프라인을 바이브 코딩으로 자동화 → 수작업 시간 90% 감소',
    ],
    impacts: ['OOC 오알람 63% 감소', '수율 예측 R² 0.71 → 0.89', '데이터 검토 시간 주 4h → 20min'],
    promptExample: `CVD-01 온도 센서 CSV(컬럼: timestamp, chamber_id, temp_celsius, recipe_step)에서
1) Z-score |Z| > 3.5인 이상치를 탐지하고 이동평균(n=5)으로 교체
2) 5분 이내 NaN은 선형 보간, 이상 구간은 Recipe step별 중간값으로 대체
3) 정제 전·후 UCL/LCL 관리도를 나란히 비교하는 HTML 대시보드를 만들어줘.
정제된 데이터와 원본을 구분하고, 교체된 포인트는 빨간 마커로 표시해줘.`,
  },
  {
    industry: 'display',
    icon: Monitor,
    title: '디스플레이 OLED TFT - AOI 좌표 노이즈 제거',
    subtitle: '10세대 Glass의 TFT 특성 데이터와 AOI 불량 좌표 오류를 정제해 불량 히트맵 품질 향상',
    problems: [
      'AOI 카메라 보정 오류로 Glass 경계 근처 좌표가 ±30mm 이상 튀는 이상치 발생',
      'TFT Vth(임계전압) 측정 시 접촉 불량에 의한 스파이크가 불량 판정 오판 유발',
      '균일도(Uniformity) 계산 시 결측치 포함으로 Edge-Center 분석 왜곡',
      '파레토 차트의 Defect 위치가 노이즈로 인해 실제 공정 포인트와 불일치',
    ],
    solutions: [
      '좌표 이상치: IQR 1.5배 기준 탐지 → Glass 중심에서의 거리 비율로 검증 후 제거',
      'Vth 스파이크: 이전 5점 이동평균에서 ±2σ 벗어나면 이상치로 대체',
      '결측 Uniformity: 같은 Zone(Center/Middle/Edge)의 평균값으로 패치',
      '정제 후 히트맵 재생성 → 불량 클러스터 위치 신뢰도 대폭 향상',
    ],
    impacts: ['좌표 오류 제거로 히트맵 정확도 +41%', 'Vth 오판정 72% 감소', '파레토 차트 신뢰도 향상'],
    promptExample: `OLED TFT 데이터 CSV(컬럼: glass_id, x_pos, y_pos, vth, uniformity, zone)에서
1) IQR 방법으로 x_pos, y_pos 이상 좌표를 탐지하고 제거
2) Vth 이상치: 5점 이동평균 ±2σ 기준 탐지 후 평균값 대체
3) Zone별 Uniformity 결측치를 동일 Zone 중간값으로 패치
4) 정제 전·후 Glass 위치 기반 Vth 히트맵과 불량 파레토를 HTML 대시보드로 만들어줘.`,
  },
  {
    industry: 'battery',
    icon: Battery,
    title: '2차전지 셀 공정 - 전압·전류 센서 노이즈 정제',
    subtitle: '원통형 배터리 화성 공정의 전압·전류 데이터 노이즈를 제거해 SOH·용량 예측 신뢰도 향상',
    problems: [
      '충방전 사이클 전환 순간 전류 센서에 ±0.3A 스파이크 발생 → 용량 계산 오차',
      '전해질 온도 NaN이 특정 배치 셀 10~15%에서 발생 → SOH 예측 배제',
      '고주파 노이즈가 dV/dQ 미분 곡선을 왜곡 → 리튬 석출 진단 오류',
      '결측·이상 데이터 포함 셀이 양품/불량 경계에 집중 → 분류 모델 정확도 하락',
    ],
    solutions: [
      '전류 스파이크: 사이클 전환 ±30초 구간에 이동평균(n=10) 적용 후 Z-score 재검증',
      '온도 결측: 같은 배치 내 인접 셀 평균으로 보간, 배치 전체 결측은 챔버 온도 프록시 사용',
      '노이즈 제거: Savitzky-Golay 필터(order=2, window=11)로 dV/dQ 곡선 평활화',
      '정제 전·후 SOH 예측 비교 및 양불 분류 정확도 리포트 자동 생성',
    ],
    impacts: ['용량 계산 오차 RMSE 0.31→0.08Ah', 'SOH 예측 MAE 2.8→1.1%', '양불 분류 정확도 82→94%'],
    promptExample: `배터리 화성 공정 CSV(컬럼: cell_id, cycle, timestamp, voltage, current, temp, soh)에서
1) 사이클 전환 구간 전류 스파이크를 이동평균(n=10) + Z-score |Z|>3으로 정제
2) temp 결측치를 배치별 인접 셀 평균으로 보간
3) voltage·current 시계열에 이동평균 스무딩 적용 후 정제 전·후 비교
4) SOH 예측 오차와 양불 분류 정확도를 정제 전·후로 비교하는 HTML 보고서를 만들어줘.`,
  },
];

// ── 노이즈 제거 Before/After 데이터 ──────────────────────────
const noisyData = [
  { t: 0, raw: 76.2, ma: 76.2 },
  { t: 1, raw: 79.4, ma: 76.8 },
  { t: 2, raw: 74.1, ma: 76.6 },
  { t: 3, raw: 78.8, ma: 77.1 },
  { t: 4, raw: 76.9, ma: 77.1 },
  { t: 5, raw: 214.5, ma: 77.3 },
  { t: 6, raw: 77.4, ma: 77.4 },
  { t: 7, raw: 75.2, ma: 77.3 },
  { t: 8, raw: 80.1, ma: 77.5 },
  { t: 9, raw: 76.6, ma: 77.2 },
  { t: 10, raw: 77.8, ma: 77.4 },
  { t: 11, raw: 73.9, ma: 77.1 },
];

// ── 실습 예제 ────────────────────────────────────────────────
const workshopExamples = [
  {
    tag: 'semi',
    title: '반도체 CVD 온도 정제',
    scenario: '400행 × 6컬럼 CVD-01 온도 로그. PM 직후 3분 결측, 전기 잡음 스파이크 8건',
    prompt: '선형 보간(결측) + Z-score |Z|>3.5(이상치) + 5-point 이동평균(노이즈) 파이프라인을 적용하고 정제 전·후 관리도를 HTML로 만들어줘.',
  },
  {
    tag: 'display',
    title: '디스플레이 Vth 이상치 제거',
    scenario: '10세대 Glass 2,400점 Vth 측정. 접촉 불량 스파이크 31건, 경계 Zone 좌표 오류',
    prompt: 'IQR 방법으로 이상치 탐지 후 Zone별 중간값 대체, 정제 전·후 Glass 히트맵을 나란히 비교해줘.',
  },
  {
    tag: 'battery',
    title: '배터리 전류 노이즈 스무딩',
    scenario: '원통형 배터리 50사이클 전류 데이터. 사이클 전환 구간 전류 스파이크, 온도 NaN 5%',
    prompt: '이동평균(n=10) + 사이클 전환 구간 Z-score 재검증으로 정제 후 dV/dQ 곡선을 정제 전·후 비교해줘.',
  },
];

// ── 정제 워크플로우 ───────────────────────────────────────────
const workflowSteps = [
  { num: '1', title: '데이터 탐색', desc: '컬럼별 NaN 비율, 분포, 범위를 먼저 확인합니다.' },
  { num: '2', title: '유형 분류', desc: '결측·이상치·노이즈를 구분하고 발생 원인을 파악합니다.' },
  { num: '3', title: '알고리즘 선택', desc: '데이터 특성과 공정 맥락에 맞는 방법을 선택합니다.' },
  { num: '4', title: '정제 적용', desc: '바이브 코딩으로 파이프라인을 자동 구현합니다.' },
  { num: '5', title: '결과 검증', desc: '정제 전·후를 시각화하고 엔지니어가 타당성을 검증합니다.' },
];

// ── 최종 체크리스트 ──────────────────────────────────────────
const finalChecklist = [
  '데이터 오염 유형: 결측치인지, 이상치인지, 노이즈인지 먼저 구분했는가?',
  '알고리즘 선택 근거: 왜 이 방법을 택했는지 공정 맥락과 함께 설명할 수 있는가?',
  '정제 파라미터: Z-score 임계값, 이동평균 윈도우, IQR 배수를 명시했는가?',
  '시각화 요청: 정제 전·후를 나란히 비교하는 차트 형식을 지정했는가?',
  '검증 조건: 정제된 포인트를 별도 마커로 표시하고 개수를 리포트에 포함시켰는가?',
];

// ── 내비게이션 링크 ──────────────────────────────────────────
const navigationLinks = [
  { label: '커리큘럼으로 돌아가기', href: 'https://heekeunlee.github.io/lecture_assist001/' },
  { label: '5강 미리보기', href: 'https://heekeunlee.github.io/lecture_assist001/' },
];

// ═══════════════════════════════════════════════════
// 차트 컴포넌트들
// ═══════════════════════════════════════════════════

function RawVsCleanChart() {
  const minTemp = 74;
  const maxTemp = 95;
  const ucl = 90;

  const toY = (v: number) => 140 - ((v - minTemp) / (maxTemp - minTemp)) * 110;
  const rawPoints = noisyData.map((d, i) => `${20 + i * 28},${d.t === 5 ? 10 : toY(d.raw)}`).join(' ');
  const maPoints = noisyData.map((d, i) => `${20 + i * 28},${toY(d.ma)}`).join(' ');
  const uclY = toY(ucl);

  return (
    <div className="noise-chart-container">
      <div className="noise-chart-header">
        <span>CVD-01 Temp 센서</span>
        <strong>이상치·노이즈 → 이동평균 정제</strong>
      </div>
      <svg viewBox="0 0 360 160" className="mini-chart-svg" style={{ height: 160 }} role="img" aria-label="CVD 온도 원시 데이터와 이동평균 정제 비교 차트">
        <line x1="14" y1={uclY} x2="340" y2={uclY} className="ucl-line" />
        <text x="16" y={uclY - 4} className="alert-label">UCL 90°C</text>
        <line x1="14" y1="140" x2="340" y2="140" className="axis-line" />
        <polyline points={rawPoints} className="trend-line" />
        <polyline points={maPoints} className="ma-line" />
        {noisyData.map((d, i) => {
          const cx = 20 + i * 28;
          const isOutlier = d.t === 5;
          const cy = isOutlier ? 10 : toY(d.raw);
          return (
            <g key={d.t}>
              <circle cx={cx} cy={cy} r={isOutlier ? 7 : 4} className={isOutlier ? 'outlier-dot' : 'normal-dot'} />
              {isOutlier && <text x={cx} y={cy - 10} textAnchor="middle" className="alert-label">214.5</text>}
            </g>
          );
        })}
      </svg>
      <div className="chart-legend">
        <span><i className="legend-raw" />원시 데이터 (Raw)</span>
        <span><i className="legend-ma" />이동평균 (MA, n=5)</span>
        <span><i className="legend-outlier" />이상치</span>
      </div>
    </div>
  );
}

function DataRowViz({ rows, type }: { rows: typeof rawSensorRows | typeof cleanedSensorRows, type: 'raw' | 'clean' }) {
  const isRaw = type === 'raw';
  const refMax = 220;

  const getBarWidth = (row: typeof rows[number]) => {
    if ('temp' in row && row.temp !== null) {
      return Math.min(100, ((row.temp as number) / refMax) * 100);
    }
    return 0;
  };

  const getStatusClass = (status: string) => {
    const map: Record<string, string> = {
      normal: 'normal',
      missing: 'missing',
      outlier: 'outlier',
      noisy: 'noisy',
      clean: 'clean',
      interpolated: 'clean',
      replaced: 'clean',
      smoothed: 'clean',
    };
    return map[status] ?? 'normal';
  };

  const getValClass = (status: string) => {
    if (!isRaw) return 'clean-val';
    if (status === 'missing') return 'missing-val';
    if (status === 'outlier') return 'outlier-val';
    return '';
  };

  return (
    <div className="raw-data-viz">
      {rows.map((row) => (
        <div className="data-row" key={row.time}>
          <span className="data-time">{row.time}</span>
          <div className="data-bar-bg">
            <div
              className={`data-bar-fill ${getStatusClass(row.status)}`}
              style={{ width: `${getBarWidth(row)}%` }}
            />
          </div>
          <span className={`data-value ${getValClass(row.status)}`}>
            {'displayVal' in row ? row.displayVal : `${(row.temp as number | null)?.toFixed(1)}°C`}
          </span>
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════
// 메인 컴포넌트
// ═══════════════════════════════════════════════════

export default function App() {
  return (
    <div className="app-container">
      {/* ── HEADER ── */}
      <header className="main-header">
        <div className="header-top">
          <motion.div
            className="logo-group"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <img
              src="https://heekeunlee.github.io/lecture01/logo.png"
              alt="LettUin Edu"
              className="header-logo"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </motion.div>
          <motion.div
            className="header-tag-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="header-tag">첨단 공정기술 엔지니어를 위한 바이브 코딩 실전</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1>바이브 코딩 4강:<br /><mark>데이터 정제 마스터</mark></h1>
          <p className="subtitle">
            반도체·디스플레이·2차전지 설비 센서 데이터의 결측치·이상치·노이즈를<br />
            AI 알고리즘으로 자동 정제하는 도구를 바이브 코딩으로 만드는 실전 수업
          </p>
          <div className="lesson-meta" aria-label="강의 메타 정보">
            <span>40분</span>
            <span>데이터 정제</span>
            <span>알고리즘 이해</span>
            <span>실습: 정제 파이프라인 도구</span>
          </div>
        </motion.div>
      </header>

      <main>
        {/* ── 01. 학습목표 ── */}
        <section>
          <span className="section-label">01. 오프닝 및 학습목표</span>
          <h2>"깨끗한 데이터 없이는 정확한 분석도 없습니다"</h2>
          <p className="section-intro">
            현장 엔지니어는 AI에게 데이터를 넘기기 전, 반드시 "쓰레기 데이터"를 걸러야 합니다.
            결측치·이상치·노이즈가 섞인 원시 센서 데이터를 그대로 분석하면 관리도가 오염되고
            수율 예측이 왜곡됩니다. 이번 강의에서는 데이터 정제의 세 가지 문제 유형을 이해하고,
            바이브 코딩으로 자동 정제 파이프라인 도구를 만드는 방법을 배웁니다.
          </p>
          <div className="learning-goals-grid" aria-label="학습목표 3가지">
            {learningGoals.map((item) => (
              <motion.div
                className="learning-goal-card"
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </motion.div>
            ))}
          </div>
          <div className="lesson-timeline" aria-label="40분 강의 진행표">
            {lessonFlow.map((item) => (
              <div className="timeline-step" key={item.label}>
                <strong>{item.time}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── 02. 왜 데이터 정제가 중요한가 ── */}
        <section>
          <span className="section-label">02. 왜 데이터 정제인가?</span>
          <h2>AI가 잘못된 데이터를 받으면 <mark>엉뚱한 답을 내놓습니다</mark></h2>
          <p className="section-intro">
            "Garbage In, Garbage Out." 공정 데이터를 AI에게 넘기기 전에 오염 여부를 확인하지 않으면,
            이상 감지 알람은 거짓 경보로 가득 차고 수율 예측 모델의 정확도는 현장에서 쓸 수 없는 수준으로 떨어집니다.
            데이터 정제는 AI를 현장 도구로 만드는 출발점입니다.
          </p>
          <div className="highlight-box">
            <p className="quote">
              "CVD 온도 데이터를 그대로 분석에 썼더니 수율 예측 R²가 0.62였습니다.
              결측·이상치·노이즈를 정제하고 나니 동일 모델이 R² 0.89로 올라갔습니다.
              데이터 정제가 모델 개발보다 수율에 더 직접적인 영향을 줬습니다."
            </p>
            <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
              — 반도체 공정 AI 도입 사례 (익명)
            </p>
          </div>

          {/* 데이터 정제 3종 카드 */}
          <div className="data-quality-grid" aria-label="데이터 오염 3가지 유형">
            {dataQualityTypes.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  className={`dq-card ${item.type}`}
                  key={item.type}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="dq-card-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{item.title}</h3>
                  <p className="definition">{item.definition}</p>
                  <pre className="example" style={{ whiteSpace: 'pre-wrap', fontSize: '0.82rem' }}>{item.example}</pre>
                  <p className="field-impact" style={{ whiteSpace: 'pre-line' }}>{item.fieldImpact}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ── 03. 원시 데이터 Before/After 시각화 ── */}
        <section>
          <span className="section-label">03. Before & After 시각화</span>
          <h2>오염된 원시 데이터와 <mark>정제 후</mark>의 차이</h2>
          <p className="section-intro">
            실제 설비 센서 로그에서 흔히 볼 수 있는 오염 패턴을 시각화합니다.
            같은 데이터가 정제 전·후에 얼마나 달라지는지 확인하고,
            각 정제 방법이 어떻게 작동하는지 이해합니다.
          </p>

          <RawVsCleanChart />

          <div className="before-after-compare">
            <motion.div
              className="compare-card before"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="compare-card-label">Before — 원시 데이터</div>
              <h4>결측치·이상치·노이즈가 섞인 온도 로그</h4>
              <DataRowViz rows={rawSensorRows} type="raw" />
              <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: '#ff453a' }}>빨간 값</strong> = 결측 | <strong style={{ color: '#ff9f0a' }}>주황 값</strong> = 이상치
              </div>
            </motion.div>

            <motion.div
              className="compare-card after"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="compare-card-label">After — 정제 완료</div>
              <h4>보간·교체·스무딩 적용 후 정제된 로그</h4>
              <DataRowViz rows={cleanedSensorRows} type="clean" />
              <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: '#34c759' }}>녹색 값</strong> = 정제 완료 (보간·교체·스무딩 포함)
              </div>
            </motion.div>
          </div>

          <div className="impact-strip">
            <div className="impact-strip-item">
              <strong>결측치 2건</strong>
              <span>선형 보간으로 복원</span>
            </div>
            <div className="impact-strip-item">
              <strong>이상치 1건</strong>
              <span>이동평균 교체 완료</span>
            </div>
            <div className="impact-strip-item">
              <strong>노이즈 4건</strong>
              <span>5-point MA 스무딩</span>
            </div>
          </div>
        </section>

        {/* ── 04. 정제 알고리즘 ── */}
        <section>
          <span className="section-label">04. 정제 알고리즘</span>
          <h2>상황에 맞는 <mark>알고리즘 선택</mark>이 핵심입니다</h2>
          <p className="section-intro">
            모든 데이터 오염에 통하는 하나의 정제 방법은 없습니다.
            결측 구간 길이, 데이터 분포, 공정 물리적 의미에 따라 올바른 방법을 선택해야
            정제된 데이터가 현장 판단에 쓸 수 있는 수준이 됩니다.
          </p>

          <div className="algo-grid">
            {algoCards.map((card) => (
              <motion.div
                className="algo-card"
                key={card.badge}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span className={`algo-card-badge ${card.badge}`}>{card.badge.toUpperCase()}</span>
                <h3>{card.title}</h3>
                <p className="algo-desc">{card.desc}</p>
                <pre className="algo-formula" style={{ whiteSpace: 'pre-wrap' }}>{card.formula}</pre>
                <div className="algo-pros-cons">
                  {card.pros.map((p) => (
                    <div className="pro" key={p}><CheckCircle2 size={13} style={{ flexShrink: 0, marginTop: 2 }} /><span>{p}</span></div>
                  ))}
                  {card.cons.map((c) => (
                    <div className="con" key={c}><AlertTriangle size={13} style={{ flexShrink: 0, marginTop: 2 }} /><span>{c}</span></div>
                  ))}
                </div>
                <p style={{ marginTop: '1rem', fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 600, borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                  추천 적용: {card.when}
                </p>
              </motion.div>
            ))}
          </div>

          {/* 알고리즘 선택 가이드 */}
          <div className="highlight-box" style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Target size={20} /> 알고리즘 선택 3단계 가이드
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
              {[
                { step: '1', q: '오염 유형은?', a: '결측 → 보간 / 이상치 → Z-score·IQR / 노이즈 → 이동평균' },
                { step: '2', q: '데이터 분포는?', a: '정규분포 → Z-score / 비모수·왜도 → IQR' },
                { step: '3', q: '결측 구간 길이?', a: '5분 미만 → 선형 보간 / 5분 이상 → 도메인 기반 대체' },
              ].map((g) => (
                <div key={g.step} style={{ background: 'var(--bg-tertiary)', padding: '1.2rem', borderRadius: '14px', border: '1px solid var(--border)' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 900, color: 'var(--accent)', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Step {g.step}</div>
                  <p style={{ fontWeight: 800, marginBottom: '0.4rem', fontSize: '0.9rem' }}>{g.q}</p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{g.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 05. 정제 워크플로우 ── */}
        <section>
          <span className="section-label">05. 정제 워크플로우</span>
          <h2>데이터 정제 <mark>5단계 프로세스</mark></h2>
          <p className="section-intro">
            공정 엔지니어가 바이브 코딩으로 데이터 정제 도구를 만들 때 따라야 할 표준 흐름입니다.
            AI에게 지시하기 전에 이 순서대로 작업지시서를 구성하면 올바른 도구가 나옵니다.
          </p>
          <div className="workflow-steps" aria-label="데이터 정제 5단계 워크플로우">
            {workflowSteps.map((step) => (
              <div className="workflow-step" key={step.num}>
                <div className="workflow-step-num">{step.num}</div>
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          {/* 바이브 코딩 작업지시서 비교 */}
          <div className="comparison-panel" style={{ marginTop: '3rem' }}>
            <div className="bad-prompt">
              <h3>부족한 지시</h3>
              <p>"설비 센서 데이터 정리해줘."</p>
              <span>문제: 어떤 오염인지, 어떤 기준으로 정제할지, 결과물 형식이 없습니다.</span>
            </div>
            <ArrowRight className="comparison-arrow" size={32} />
            <div className="good-prompt">
              <h3>엔지니어형 지시</h3>
              <p>
                CVD-01 온도 센서 CSV에서 ① NaN은 선형 보간 ② Z-score |Z|{'>'}3.5 이상치는 이동평균(n=5) 교체
                ③ 잔여 노이즈는 5-point 이동평균으로 스무딩하고,
                정제 전·후 UCL/LCL 관리도, 교체 포인트 개수, 정제율을 HTML 대시보드로 보여줘.
              </p>
              <span>핵심: 정제 유형·기준·파라미터·산출물이 모두 명시되어 있습니다.</span>
            </div>
          </div>
        </section>

        {/* ── 06. 반도체/디스플레이/2차전지 현장 사례 ── */}
        <section>
          <span className="section-label">06. 첨단 공정기술 현장 사례</span>
          <h2>반도체·디스플레이·2차전지 <mark>실전 정제 사례</mark></h2>
          <p className="section-intro">
            각 산업의 공정 특성에 맞는 데이터 오염 유형과 정제 전략을 살펴봅니다.
            문제 상황, 정제 방법, AI 작업지시서 예시, 실제 개선 효과까지 함께 확인합니다.
          </p>

          <div className="industry-cases">
            {industryCases.map((ic, idx) => {
              const Icon = ic.icon;
              return (
                <motion.div
                  className="industry-case"
                  key={ic.industry}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="industry-case-head">
                    <div className={`industry-badge ${ic.industry}`}>
                      <Icon size={28} />
                    </div>
                    <div className="industry-case-title">
                      <h3>{ic.title}</h3>
                      <p>{ic.subtitle}</p>
                    </div>
                  </div>

                  <div className="industry-case-body">
                    <div className="industry-panel problem">
                      <span className="industry-panel-tag">Before — 문제 상황</span>
                      <h4>데이터 오염으로 인한 현장 어려움</h4>
                      <ul>
                        {ic.problems.map((p) => <li key={p}>{p}</li>)}
                      </ul>
                    </div>
                    <div className="industry-panel solution">
                      <span className="industry-panel-tag">After — 정제 전략</span>
                      <h4>바이브 코딩 정제 파이프라인 적용</h4>
                      <ul>
                        {ic.solutions.map((s) => <li key={s}>{s}</li>)}
                      </ul>
                      <div className="impact-chips">
                        {ic.impacts.map((imp) => (
                          <span className="impact-chip" key={imp}>{imp}</span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="deep-dive-chart-wrap">
                    <h4>바이브 코딩 작업지시서 예시</h4>
                    <div className="prompt-box-card">
                      <div className="prompt-box-label">
                        <Sparkles size={14} />
                        Vibe Coding Prompt
                      </div>
                      <p className="prompt-box-text">{ic.promptExample}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ── 07. 의도 설계 ── */}
        <section>
          <span className="section-label">07. 의도 설계 심화</span>
          <h2>정제 도구 작업지시서의 <mark>5가지 필수 요소</mark></h2>
          <p className="section-intro">
            데이터 정제 도구를 AI에게 의뢰할 때 빠지면 안 되는 5가지 구성 요소를 확인합니다.
            이 요소들이 갖춰져야 AI가 현장에서 바로 쓸 수 있는 정제 파이프라인을 만들어줍니다.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.2rem', margin: '2rem 0' }}>
            {[
              { num: '①', label: '데이터 설명', text: '파일 형식, 컬럼명, 단위, 측정 주기, 기간을 명시' },
              { num: '②', label: '오염 유형', text: '결측치인지 이상치인지 노이즈인지 구분해서 각각 지정' },
              { num: '③', label: '알고리즘 & 파라미터', text: 'Z-score 임계값, MA 윈도우 크기, IQR 배수를 직접 지정' },
              { num: '④', label: '산출물 형식', text: '정제 전·후 비교 차트, 관리도, 교체 포인트 개수 리포트' },
              { num: '⑤', label: '검증 조건', text: '정제된 포인트를 별도 마커로 표시, 엔지니어 재확인 항목 분리' },
            ].map((item) => (
              <div key={item.num} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '18px', padding: '1.5rem' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--accent)', marginBottom: '0.5rem' }}>{item.num}</div>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 800, marginBottom: '0.5rem' }}>{item.label}</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{item.text}</p>
              </div>
            ))}
          </div>

          <div className="template-card">
            <div>
              <FileText size={28} color="var(--accent)" />
              <h3>데이터 정제 작업지시서 템플릿</h3>
            </div>
            <p>
              나는 <span>[공정/설비명]</span>의 <span>[센서명·컬럼·단위·기간]</span> 데이터에서
              <span>[결측치 / 이상치 / 노이즈]</span> 문제를 처리하고 싶다.
              정제 방법은 <span>{'[Z-score|Z|>임계값 / IQR 1.5배 / 이동평균 n=윈도우]'}</span>를 사용하고,
              결과물로 <span>[정제 전·후 비교 차트 / 관리도 / 교체 포인트 개수 요약]</span>이 포함된
              <span>[HTML 대시보드 / 보고서]</span>를 만들어줘.
              정제된 포인트는 별도 마커로 표시하고 엔지니어가 검토해야 할 구간을 분리해줘.
            </p>
          </div>
        </section>

        {/* ── 08. 미니 워크숍 ── */}
        <section>
          <span className="section-label">08. 미니 워크숍</span>
          <h2>실습: 내 현장 데이터용 <mark>정제 작업지시서</mark> 만들기</h2>
          <p className="section-intro">
            아래 3가지 주제 중 하나를 선택하거나 본인의 공정 데이터를 기준으로
            AI에게 전달할 데이터 정제 작업지시서를 작성합니다.
          </p>
          <div className="workshop-flow" aria-label="워크숍 진행 순서">
            <div><strong>2분</strong><span>데이터 고르기</span></div>
            <div><strong>3분</strong><span>오염 유형 파악</span></div>
            <div><strong>3분</strong><span>알고리즘 선택</span></div>
            <div><strong>2분</strong><span>지시서 완성</span></div>
          </div>

          <div className="workshop-cards">
            {workshopExamples.map((ex) => (
              <motion.div
                className="workshop-card"
                key={ex.tag}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span className={`workshop-card-tag ${ex.tag}`}>{ex.tag === 'semi' ? '반도체' : ex.tag === 'display' ? '디스플레이' : '2차전지'}</span>
                <h3>{ex.title}</h3>
                <p style={{ marginBottom: '1rem' }}><strong>시나리오:</strong> {ex.scenario}</p>
                <div className="prompt-box-card">
                  <div className="prompt-box-label"><Sparkles size={13} /> 지시문 예시</div>
                  <p className="prompt-box-text">{ex.prompt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── 09. 품질 점검 및 정리 ── */}
        <section>
          <span className="section-label">09. 품질 점검 및 정리</span>
          <h2>정제 파이프라인 완성 전, 이 5가지를 확인하세요</h2>
          <div className="checklist">
            {finalChecklist.map((item) => (
              <div className="check-item" key={item}>
                <CheckCircle2 size={20} />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="wrap-message">
            <Quote size={36} color="var(--accent)" />
            <h3>"AI는 데이터를 세탁하지 않습니다.<br />세탁 기준을 설계하는 것은 엔지니어의 몫입니다."</h3>
            <p>다음 강의: 정제된 데이터로 수율 히트맵과 웨이퍼 맵을 인터랙티브하게 시각화하기 (5강)</p>
          </div>

          <div className="lesson-actions">
            {navigationLinks.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
                <ArrowRight size={16} />
              </a>
            ))}
          </div>
        </section>

        {/* ── 마무리 포인트 ── */}
        <section className="professional-point">
          <div className="highlight-box" style={{ background: 'var(--accent)', color: 'white', border: 'none', borderRadius: '24px' }}>
            <h3 style={{ color: 'white' }}>Advanced Process Engineering Point</h3>
            <p style={{ color: 'rgba(255,255,255,0.85)', marginTop: '1rem', fontSize: '1.1rem', lineHeight: 1.7 }}>
              "데이터 정제는 단순 전처리가 아니라, 공정 물리와 장비 특성을 이해한 엔지니어만이
              올바르게 설계할 수 있는 판단의 영역입니다. 바이브 코딩은 그 판단을 자동화 도구로
              빠르게 구현하는 수단입니다. AI가 만든 정제 파이프라인도 최종 타당성은
              공정을 이해하는 엔지니어가 검증합니다."
            </p>
            <div className="point-strip">
              <span><Filter size={16} /> 정제 기준은 엔지니어가 설계합니다</span>
              <span><TrendingUp size={16} /> 파이프라인은 AI가 구현합니다</span>
              <span><Wrench size={16} /> 타당성은 사람이 검증합니다</span>
            </div>
          </div>
        </section>

        {/* ── 강의 요약 ── */}
        <section>
          <span className="section-label">강의 요약</span>
          <h2>오늘 배운 것들</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {[
              { icon: Database, label: '결측치', desc: '선형 보간·도메인 평균으로 복원' },
              { icon: AlertTriangle, label: '이상치', desc: 'Z-score·IQR으로 탐지·교체' },
              { icon: Activity, label: '노이즈', desc: '이동평균·Savitzky-Golay 스무딩' },
              { icon: BarChart3, label: '시각화', desc: '정제 전·후 관리도 비교' },
              { icon: FlaskConical, label: '현장 적용', desc: '반도체·디스플레이·2차전지 사례' },
              { icon: Zap, label: '바이브 코딩', desc: '5요소 작업지시서 → 파이프라인 자동화' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '18px', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <Icon size={22} color="var(--accent)" />
                  <strong style={{ fontSize: '0.95rem' }}>{item.label}</strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{item.desc}</span>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Vibe Coding for Fine Tech Engineering | LettUin Edu</p>
      </footer>
    </div>
  );
}
