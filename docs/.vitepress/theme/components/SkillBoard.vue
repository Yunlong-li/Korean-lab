<script setup lang="ts">
const skills = [
  {
    title: '听',
    goal: '先听出音节边界，再听懂高频句型。',
    routine: '每天 10 分钟：单音节辨认、跟读短句、复述关键词。'
  },
  {
    title: '说',
    goal: '从固定问候句开始，逐步替换人称、地点、时间。',
    routine: '每天 8 分钟：影子跟读、录音对比、三句自我介绍。'
  },
  {
    title: '读',
    goal: '掌握韩文字母组合规则，能读出陌生音节。',
    routine: '每天 12 分钟：字母拼读、菜单/路牌词、短对话朗读。'
  },
  {
    title: '写',
    goal: '先写音节块，再写日常短句和小段落。',
    routine: '每天 10 分钟：抄写字母、替换造句、三行日记。'
  }
]
</script>

<template>
  <div class="skill-board">
    <article v-for="skill in skills" :key="skill.title" class="skill-card">
      <div class="skill-badge">{{ skill.title }}</div>
      <h3>{{ skill.goal }}</h3>
      <p>{{ skill.routine }}</p>
    </article>
  </div>
</template>
