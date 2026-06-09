export type Element = 'fire' | 'water' | 'wood' | 'metal' | 'earth'

export interface CompatibilityInput {
  dogName: string
  dogBreed: string
  dogBirth: string
  dogTime: string
  dogTimeUnknown: boolean
  ownerBirth: string
  ownerTime: string
  ownerTimeUnknown: boolean
}

export interface CompatibilityResult {
  score: number
  title: string
  dogElement: Element
  ownerElement: Element
  dogPersonality: string
  chemistry: string
  tip: string
}

export interface OwnerInput {
  birth: string
  time: string
  timeUnknown: boolean
}

export interface OwnerResult {
  element: Element
  title: string
  personality: string
  strength: string
  weakness: string
  luckyColor: string
  luckyNumber: number
  advice: string
}

export interface DailyInput {
  dogName: string
  ownerBirth: string
}

export interface DailyResult {
  ownerLuck: number
  dogLuck: number
  totalLuck: number
  ownerMessage: string
  dogMessage: string
  luckyItem: string
  caution: string
}

const ELEMENT_LABELS: Record<Element, string> = {
  fire: '불',
  water: '물',
  wood: '나무',
  metal: '금',
  earth: '흙',
}

const ELEMENT_TRAITS: Record<Element, string> = {
  fire: '열정적이고 에너지가 넘치는',
  water: '호기심이 넘치고 애교가 가득한',
  wood: '성장 욕구가 강하고 활발한',
  metal: '의리 있고 당당한',
  earth: '온순하고 포근한',
}

const OWNER_TRAITS: Record<Element, string> = {
  fire: '따뜻한 불의 기운',
  water: '유연한 물의 기운',
  wood: '성장하는 나무의 기운',
  metal: '단단한 금의 기운',
  earth: '포근한 흙의 기운',
}

const DOG_ARCHETYPES = [
  '천생 막내 기질',
  '의리 있는 수호자 기질',
  '호기심 대왕 탐험가 기질',
  '애교 만렙 인싸 기질',
  '고집 센 귀여운 왕자/공주 기질',
]

const COMPAT_TITLES = [
  { min: 95, text: '전생에 부부였던\n영혼의 단짝 🐾' },
  { min: 88, text: '말하지 않아도 통하는\n찰떡 콤비 💕' },
  { min: 80, text: '서로를 채워주는\n환상의 짝꿍 ✨' },
  { min: 72, text: '조금씩 맞춰가면\n더 깊어지는 인연 🌱' },
  { min: 0, text: '다른 매력이 만나\n특별한 케미를 만드는 사이 🎭' },
]

function hashString(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0
  }
  return hash
}

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length]
}

export function getElementFromDate(dateStr: string, timeStr = ''): Element {
  const elements: Element[] = ['fire', 'water', 'wood', 'metal', 'earth']
  const seed = hashString(`${dateStr}-${timeStr}`)
  return elements[seed % elements.length]
}

export function calculateCompatibility(
  input: CompatibilityInput,
): CompatibilityResult {
  const dogElement = getElementFromDate(
    input.dogBirth,
    input.dogTimeUnknown ? '' : input.dogTime,
  )
  const ownerElement = getElementFromDate(
    input.ownerBirth,
    input.ownerTimeUnknown ? '' : input.ownerTime,
  )

  const baseSeed = hashString(
    `${input.dogName}-${input.dogBreed}-${input.dogBirth}-${input.ownerBirth}`,
  )
  const elementBonus =
    dogElement === ownerElement ? 8 : complementaryElements(dogElement, ownerElement) ? 12 : 0
  const score = 65 + (baseSeed % 28) + elementBonus
  const clampedScore = Math.min(99, Math.max(65, score))

  const title =
    COMPAT_TITLES.find((t) => clampedScore >= t.min)?.text ?? COMPAT_TITLES.at(-1)!.text

  const archetype = pick(DOG_ARCHETYPES, baseSeed)
  const dogLabel = ELEMENT_LABELS[dogElement]
  const dogTrait = ELEMENT_TRAITS[dogElement]

  const dogPersonality = `${dogLabel}의 기운을 타고난 ${input.dogName}는 ${dogTrait} **${archetype}**이에요. 겉으로는 새침해 보여도 속마음은 누구보다 다정하고, 좋아하는 사람 곁을 졸졸 따라다니는 사랑둥이랍니다. 다만 기분이 상하면 토라져서 등을 돌려버리는 귀여운 고집도 숨어 있어요.`

  const ownerLabel = OWNER_TRAITS[ownerElement]
  const dogElLabel = ELEMENT_LABELS[dogElement]
  const chemistry = `${ownerLabel}을 가진 주인님과 ${dogElLabel}의 기운을 가진 ${input.dogName}는 서로의 부족함을 채워주는 **환상의 짝꿍**이에요. 주인님이 이끌면 ${input.dogName}가 기쁘게 따라오는, 말하지 않아도 통하는 사이랍니다.`

  const tips = [
    `바쁘다고 산책을 거르면 ${input.dogName}가 삐질 수 있어요. 하루 10분이라도 눈을 맞춰주면 궁합 점수가 쑥쑥 올라가요!`,
    `${input.dogName}에게 간식 하나와 따뜻한 말 한마디가 최고의 애정 표현이에요.`,
    `주인님의 기운과 ${input.dogName}의 기운이 잘 맞을 때는 함께 낮잠 자기가 행운을 불러온답니다.`,
    `견종 ${input.dogBreed}의 특성상, 규칙적인 루틴을 지켜주면 ${input.dogName}가 더 행복해져요.`,
  ]

  return {
    score: clampedScore,
    title,
    dogElement,
    ownerElement,
    dogPersonality,
    chemistry,
    tip: pick(tips, baseSeed + 3),
  }
}

function complementaryElements(a: Element, b: Element): boolean {
  const pairs: [Element, Element][] = [
    ['fire', 'water'],
    ['wood', 'metal'],
    ['earth', 'wood'],
    ['fire', 'earth'],
    ['water', 'wood'],
  ]
  return pairs.some(
    ([x, y]) => (a === x && b === y) || (a === y && b === x),
  )
}

const OWNER_TITLES: Record<Element, string> = {
  fire: '타오르는 열정의 리더 🔥',
  water: '유연한 지혜의 흐름 💧',
  wood: '끊임없이 자라는 성장형 🌿',
  metal: '단단한 의지의 수호자 ⚔️',
  earth: '포근한 안식의 수호천사 🌾',
}

export function calculateOwnerFortune(input: OwnerInput): OwnerResult {
  const element = getElementFromDate(
    input.birth,
    input.timeUnknown ? '' : input.time,
  )
  const seed = hashString(`${input.birth}-${input.time}`)

  const personalities: Record<Element, string> = {
    fire: '타고난 추진력으로 주변을 밝게 만드는 타입이에요. 새로운 도전을 두려워하지 않고, 반려견에게도 활기찬 에너지를 전해줍니다.',
    water: '상황에 유연하게 대처하는 센스가 뛰어나요. 강아지의 작은 기분 변화도 민감하게 캐치하는 다정한 주인님이랍니다.',
    wood: '꾸준함이 무기인 성장형 주인님이에요. 반려견과 함께하는 일상 속에서 작은 변화도 소중히 여기는 따뜻한 마음의 소유자예요.',
    metal: '원칙과 의리를 중시하는 든든한 타입이에요. 강아지에게 안정감을 주는 믿음직한 보호자 역할을 자연스럽게 해내요.',
    earth: '포근하고 차분한 기운으로 주변을 편안하게 만드는 타입이에요. 강아지가 가장 편히 쉴 수 있는 안식처 같은 존재랍니다.',
  }

  const strengths: Record<Element, string> = {
    fire: '결단력과 긍정 에너지',
    water: '공감 능력과 섬세한 배려',
    wood: '성실함과 꾸준한 애정 표현',
    metal: '책임감과 든든한 보호 본능',
    earth: '인내심과 포근한 안정감',
  }

  const weaknesses: Record<Element, string> = {
    fire: '가끔 성급하게 결론 내리기',
    water: '걱정이 많아지면 지치기',
    wood: '루틴에 집착해 융통성 잃기',
    metal: '고집이 세져 강아지와 충돌',
    earth: '변화를 늦게 받아들이기',
  }

  const colors: Record<Element, string> = {
    fire: '따뜻한 코랄 핑크',
    water: '맑은 스카이 블루',
    wood: '싱그러운 민트 그린',
    metal: '고급스러운 실버 화이트',
    earth: '포근한 베이지 크림',
  }

  const advices: Record<Element, string> = {
    fire: '오늘은 강아지와 함께 가벼운 산책으로 에너지를 나눠보세요!',
    water: '강아지의 눈을 바라보며 잠깐의 조용한 시간을 가져보세요.',
    wood: '함께하는 루틴에 작은 새로움 하나를 더보면 행운이 찾아올 거예요.',
    metal: '칭찬 한마디가 강아지와의 유대를 더 단단하게 만들어줘요.',
    earth: '포근한 담요 위에서 함께 쉬는 시간이 오늘의 행운 포인트예요.',
  }

  return {
    element,
    title: OWNER_TITLES[element],
    personality: personalities[element],
    strength: strengths[element],
    weakness: weaknesses[element],
    luckyColor: colors[element],
    luckyNumber: (seed % 9) + 1,
    advice: advices[element],
  }
}

export function calculateDailyFortune(input: DailyInput): DailyResult {
  const today = new Date().toISOString().slice(0, 10)
  const seed = hashString(`${today}-${input.dogName}-${input.ownerBirth}`)

  const ownerLuck = 60 + (seed % 36)
  const dogLuck = 60 + ((seed * 7) % 36)
  const totalLuck = Math.round((ownerLuck + dogLuck) / 2)

  const ownerMessages = [
    '오늘은 직감이 빛나는 날! 강아지에게 먼저 다가가면 좋은 일이 생겨요.',
    '작은 친절이 큰 행운을 불러오는 날이에요. 산책 길에서 웃음이 찾아올 거예요.',
    '차분하게 하루를내면 저녁에 포근한 보상이 기다리고 있어요.',
    '새로운 간식이나 장난감이 케미를 업! 시켜보는 건 어떨까요?',
    '오늘은 "좋아해"라고 말해주는 날. 강아지의 꼬리가 답해줄 거예요.',
  ]

  const dogMessages = [
    `${input.dogName}의 행운 지수가 높아요! 간식 행운이 기다리고 있답니다 🦴`,
    `${input.dogName}는 오늘 산책에서 특별한 발견을 할지도 몰라요! 🐾`,
    `${input.dogName}의 애교 파워가 상승 중! 안아주면 행운이 배가 돼요 🤗`,
    `${input.dogName}는 오늘 낮잠 운이 최고. 함께 느긋하게 쉬어보세요 😴`,
    `${input.dogName}의 호기심이 행운을 이끌어요. 새로운 길로 산책 가보세요! 🌿`,
  ]

  const luckyItems = ['노란 리본 🎀', '따뜻한 담요 🧣', '육포 간식 🦴', '공원 벤치 ☀️', '쫀득한 장난감 🎾']
  const cautions = [
    '너무 바쁘게 움직이면 둘 다 지칠 수 있어요. 쉬는 시간도 잊지 마세요.',
    '낯선 개와의 만남에서 살짝 긴장할 수 있어요. 천천히 접근해 주세요.',
    '식사 시간이 조금 밀리면 기분이 삐뚤어질 수 있어요.',
    '비나 더운 날씨에는 짧은 산책으로 조절하면 좋아요.',
    '소파 점령 전쟁이 일어날 수 있어요. 양보 한번 해주면 평화가 찾아옵니다.',
  ]

  return {
    ownerLuck,
    dogLuck,
    totalLuck,
    ownerMessage: pick(ownerMessages, seed),
    dogMessage: pick(dogMessages, seed + 1),
    luckyItem: pick(luckyItems, seed + 2),
    caution: pick(cautions, seed + 3),
  }
}
