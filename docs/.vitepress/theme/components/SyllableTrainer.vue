<script setup lang="ts">
import { computed, ref } from 'vue'

type Card = {
  hangul: string
  roman: string
  meaning: string
  hint: string
}

const cards: Card[] = [
  { hangul: '아', roman: 'a', meaning: '啊 / 基础元音', hint: '嘴巴自然张开，声音短而干净。' },
  { hangul: '오', roman: 'o', meaning: '哦 / 圆唇元音', hint: '嘴唇收圆，声音靠后。' },
  { hangul: '우', roman: 'u', meaning: '乌 / 圆唇元音', hint: '嘴唇更收，像中文“乌”。' },
  { hangul: '가', roman: 'ga/ka', meaning: '字块：ㄱ + ㅏ', hint: '韩文按音节拼成方块，不是一串字母。' },
  { hangul: '나', roman: 'na', meaning: '字块：ㄴ + ㅏ', hint: '舌尖碰上齿龈，像中文 n。' },
  { hangul: '마', roman: 'ma', meaning: '字块：ㅁ + ㅏ', hint: '双唇闭合后放开，像中文 m。' }
]

const index = ref(0)
const showHint = ref(false)
const selectedVoice = ref('')
const current = computed(() => cards[index.value])

function nextCard() {
  index.value = (index.value + 1) % cards.length
  showHint.value = false
}

function previousCard() {
  index.value = (index.value - 1 + cards.length) % cards.length
  showHint.value = false
}

function speak() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return
  }

  const utterance = new SpeechSynthesisUtterance(current.value.hangul)
  utterance.lang = 'ko-KR'
  utterance.rate = 0.72
  const voices = window.speechSynthesis.getVoices()
  const koreanVoice = voices.find((voice) => voice.lang.toLowerCase().startsWith('ko'))
  if (koreanVoice) {
    utterance.voice = koreanVoice
    selectedVoice.value = koreanVoice.name
  }
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}
</script>

<template>
  <section class="trainer" aria-label="韩文字母发音练习">
    <div class="trainer-stage">
      <p class="trainer-kicker">点击听音，再跟读 3 遍</p>
      <div class="trainer-hangul">{{ current.hangul }}</div>
      <p class="trainer-roman">{{ current.roman }} · {{ current.meaning }}</p>
      <p v-if="showHint" class="trainer-hint">{{ current.hint }}</p>
    </div>
    <div class="trainer-actions">
      <button type="button" class="icon-button" aria-label="上一个" title="上一个" @click="previousCard">‹</button>
      <button type="button" class="primary-button" @click="speak">播放发音</button>
      <button type="button" class="ghost-button" @click="showHint = !showHint">{{ showHint ? '收起提示' : '发音提示' }}</button>
      <button type="button" class="icon-button" aria-label="下一个" title="下一个" @click="nextCard">›</button>
    </div>
    <p v-if="selectedVoice" class="trainer-note">当前使用系统韩语语音：{{ selectedVoice }}</p>
  </section>
</template>
