<template>
  <div class="login-container">
    <vue-particles
      id="tsparticles"
      :options="particlesOptions"
    />
    
    <div class="lang-toggle-wrapper">
       <el-button link class="lang-toggle" @click="toggleLang">
          {{ $t('header.lang') }}
       </el-button>
    </div>

    <main class="login-main">
      <div class="login-card bubble-card">
        <div class="login-header">
          <div class="logo-circle"></div>
          <h2 class="title">{{ $t('login.title') }}</h2>
          <div class="subtitle">{{ $t('header.logo') }}</div>
        </div>

        <el-form :model="form" :rules="rules" ref="loginFormRef" label-width="0">
          <el-form-item prop="phone">
            <el-input v-model="form.phone" :placeholder="$t('login.phone')" prefix-icon="Iphone" size="large" class="macaron-input" />
          </el-form-item>
          
          <el-form-item prop="password">
            <el-input v-model="form.password" type="password" :placeholder="$t('login.password')" prefix-icon="Lock" size="large" show-password class="macaron-input" />
          </el-form-item>
          
          <el-form-item prop="captcha">
            <div class="captcha-row">
              <el-input v-model="form.captcha" :placeholder="$t('login.captcha')" prefix-icon="Key" size="large" @keyup.enter="handleLogin" class="macaron-input" />
              <div class="captcha-img" v-html="captchaSvg" @click="getCaptchaRaw"></div>
            </div>
          </el-form-item>
          
          <button type="button" class="macaron-submit" :disabled="loading" @click="handleLogin">
            <span v-if="!loading">{{ $t('login.submit') }}</span>
            <el-icon v-else class="is-loading"><Loading /></el-icon>
          </button>
        </el-form>

        <div class="bottom-bg"></div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/store/user'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { Iphone, Lock, Key, Loading } from '@element-plus/icons-vue'
import { useI18n } from 'vue-i18n'
import axios from 'axios'

const { t, locale } = useI18n()
const router = useRouter()
const userStore = useUserStore()
const loginFormRef = ref(null)
const loading = ref(false)
const captchaSvg = ref('')

const form = ref({
  phone: '',
  password: '',
  captcha: '',
  captchaKey: ''
})

const rules = {
  phone: [{ required: true, message: t('login.rule.phone'), trigger: 'blur' }],
  password: [{ required: true, message: t('login.rule.password'), trigger: 'blur' }],
  captcha: [{ required: true, message: t('login.rule.captcha'), trigger: 'blur' }]
}

const toggleLang = () => {
  locale.value = locale.value === 'zh' ? 'en' : 'zh'
}

const getCaptchaRaw = async () => {
  try {
    const res = await axios.get('/user/captcha', {
      baseURL: '/api', 
      responseType: 'text'
    })
    captchaSvg.value = res.data
    form.value.captchaKey = res.headers['captchakey']
  } catch (e) {
    console.error(e)
  }
}

const handleLogin = async () => {
  if (!loginFormRef.value) return
  await loginFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      const success = await userStore.login(form.value)
      loading.value = false
      if (success) {
        ElMessage.success(t('login.success') || 'Login Successful')
        router.push('/admin')
      } else {
        getCaptchaRaw()
      }
    }
  })
}

const particlesOptions = ref({
  background: { color: { value: '#fcfcfc' } },
  fpsLimit: 120,
  particles: {
    color: { value: ['#b3e5fc', '#ffccbc', '#c8e6c9', '#f8bbd0'] },
    links: { color: '#bbb', distance: 150, enable: true, opacity: 0.1, width: 1 },
    move: { direction: 'none', enable: true, outMode: 'bounce', speed: 1 },
    number: { density: { enable: true, area: 800 }, value: 30 },
    opacity: { value: 0.5 },
    shape: { type: 'circle' },
    size: { random: true, value: { min: 2, max: 6 } }
  }
})

onMounted(() => {
  getCaptchaRaw()
})
</script>

<style scoped lang="scss">
.login-container {
  position: relative;
  min-height: 100vh;
  background: #fbfbfd;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

#tsparticles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.lang-toggle-wrapper {
  position: fixed;
  top: 40px;
  right: 40px;
  z-index: 100;
  .lang-toggle { font-weight: 700; color: #576574; }
}

.login-main {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 440px;
  padding: 20px;
}

.bubble-card {
  background: #fff;
  border-radius: 40px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.05);
  padding: 60px 48px;
  position: relative;
  overflow: hidden;
  border: 1px solid #f0f0f0;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
  
  .logo-circle {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #55efc4, #81ecec);
    border-radius: 50%;
    margin: 0 auto 20px;
    box-shadow: 0 8px 15px rgba(85, 239, 196, 0.2);
  }
  
  .title {
    font-size: 2.2rem;
    font-weight: 900;
    color: #2c3e50;
    margin: 0;
    letter-spacing: -1px;
  }
  .subtitle {
    font-size: 0.85rem;
    color: #adb5bd;
    font-weight: 600;
    margin-top: 8px;
    text-transform: uppercase;
    letter-spacing: 2px;
  }
}

.macaron-input {
  :deep(.el-input__wrapper) {
    background: #f8f9fa;
    border: 2px solid #efefef;
    box-shadow: none;
    border-radius: 16px;
    padding: 12px 16px;
    transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    
    &.is-focus {
      border-color: #55efc4;
      background: #fff;
      transform: scale(1.02);
    }
  }
  
  :deep(.el-input__inner) {
    color: #333;
    font-weight: 600;
    &::placeholder { color: #ccc; }
  }
}

.captcha-row {
  display: flex;
  gap: 12px;
  .captcha-img {
    width: 130px;
    height: 52px;
    background: #fff;
    border-radius: 12px;
    border: 1px solid #eee;
    cursor: pointer;
    overflow: hidden;
    flex-shrink: 0;
    :deep(svg) { width: 100%; height: 100%; }
  }
}

.macaron-submit {
  width: 100%;
  padding: 18px;
  background: #fab1a0;
  color: #fff;
  border: none;
  border-radius: 20px;
  font-size: 1.1rem;
  font-weight: 800;
  cursor: pointer;
  margin-top: 20px;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 10px 20px rgba(250, 177, 160, 0.2);
  
  &:hover { 
    transform: translateY(-5px); 
    box-shadow: 0 15px 30px rgba(250, 177, 160, 0.4);
    background: #ff7675;
  }
  &:disabled { opacity: 0.5; transform: none; box-shadow: none; }
}

.bottom-bg {
  position: absolute;
  bottom: -50px;
  right: -50px;
  width: 150px;
  height: 150px;
  background: radial-gradient(circle, rgba(129, 236, 236, 0.1) 0%, transparent 70%);
  pointer-events: none;
}

:deep(.el-form-item) { margin-bottom: 24px; }
</style>
