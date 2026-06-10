import DefaultTheme from 'vitepress/theme'
import SyllableTrainer from './components/SyllableTrainer.vue'
import SkillBoard from './components/SkillBoard.vue'
import './styles.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('SyllableTrainer', SyllableTrainer)
    app.component('SkillBoard', SkillBoard)
  }
}
