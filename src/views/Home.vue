<template>
  <div class="home-container">
    <vue-particles
      id="tsparticles"
      :options="particlesOptions"
    />
    
    <nav class="nav">
      <div class="nav-wrapper">
        <div class="logo-group">
          <div class="logo-icon"></div>
          <div class="logo-text">{{ t('header.title') }}</div>
        </div>
        <div class="links">
          <el-button link class="lang-toggle" @click="toggleLang">
            {{ t('header.lang') }}
          </el-button>
          <!-- <el-button round class="login-btn" @click="$router.push('/login')">
            {{ t('home.nav.login') }}
          </el-button> -->
        </div>
      </div>
    </nav>

    <!-- HERO SECTION -->
    <section class="hero-section">
      <div class="hero-wrapper">
        <div class="hero-text-content">
          <h1 class="hero-title">
            <span class="mint">{{ t('home.hero.title_part1') }}</span>
            <span class="peach">{{ t('home.hero.title_part2') }}</span>
            <span class="blue">{{ t('home.hero.title_part3') }}</span>
          </h1>
          <p class="hero-sub">{{ t('home.hero.subtitle') }}</p>
          <div class="hero-actions">
            <!-- <button class="macaron-btn mint" @click="$router.push('/login')">
              {{ t('home.hero.start') }}
            </button> -->
            <button class="macaron-btn plain" @click="scrollNext">
              {{ t('home.hero.more') }}
            </button>
          </div>
        </div>

        <!-- HERO SCENARIOS GALLERY -->
        <div class="hero-gallery">
          <div class="scenario-card card-mj">
            <div class="card-tag">无人麻将馆</div>
            <div class="card-icon">🀄️</div>
          </div>
          <div class="scenario-card card-qp">
            <div class="card-tag">无人棋牌室</div>
            <div class="card-icon">🃏</div>
          </div>
          <div class="scenario-card card-yx">
            <div class="card-tag">无人游艺厅</div>
            <div class="card-icon">🎮</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ROLES SHOWCASE -->
    <section class="roles-section" id="roles">
      <div class="main-container">
        <div class="section-title-group">
          <h2 class="title">{{ t('home.roles.title') }}</h2>
          <p class="subtitle">{{ t('home.roles.subtitle') }}</p>
        </div>

        <div class="roles-grid">
          <!-- MERCHANT -->
          <div class="role-card peach-border">
            <div class="role-image-box">
               <img :src="bossImg" alt="Merchant" class="role-img">
            </div>
            <div class="role-info">
              <span class="role-tag tag-peach">{{ t('home.roles.merchant.tag') }}</span>
              <h3>{{ t('home.roles.merchant.title') }}</h3>
              <p>{{ t('home.roles.merchant.desc') }}</p>
              <ul class="feature-dots">
                <li v-for="(f, i) in tm('home.roles.merchant.features')" :key="i">{{ rt(f) }}</li>
              </ul>
            </div>
          </div>

          <!-- USER -->
          <div class="role-card mint-border">
            <div class="role-image-box">
               <img :src="vibeImg" alt="User" class="role-img">
            </div>
            <div class="role-info">
              <span class="role-tag tag-mint">{{ t('home.roles.user.tag') }}</span>
              <h3>{{ t('home.roles.user.title') }}</h3>
              <p>{{ t('home.roles.user.desc') }}</p>
              <ul class="feature-dots">
                <li v-for="(f, j) in tm('home.roles.user.features')" :key="j">{{ rt(f) }}</li>
              </ul>
            </div>
          </div>

          <!-- CLEANER -->
          <div class="role-card blue-border">
            <div class="role-image-box">
               <div class="svg-icon-placeholder">🧹</div>
            </div>
            <div class="role-info">
              <span class="role-tag tag-blue">{{ t('home.roles.cleaner.tag') }}</span>
              <h3>{{ t('home.roles.cleaner.title') }}</h3>
              <p>{{ t('home.roles.cleaner.desc') }}</p>
              <ul class="feature-dots">
                <li v-for="(f, k) in tm('home.roles.cleaner.features')" :key="k">{{ rt(f) }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ECOSYSTEM SECTION -->
    <section class="eco-section">
      <div class="main-container eco-container">
        <div class="eco-text">
          <h2 class="title">{{ t('home.ecosystem.title') }}</h2>
          <p class="subtitle">{{ t('home.ecosystem.subtitle') }}</p>
          
          <div class="eco-list">
            <div class="eco-card bubble-mint">
              <h4>{{ t('home.ecosystem.features.map.title') }}</h4>
              <p>{{ t('home.ecosystem.features.map.desc') }}</p>
            </div>
            <div class="eco-card bubble-peach">
              <h4>{{ t('home.ecosystem.features.nearby.title') }}</h4>
              <p>{{ t('home.ecosystem.features.nearby.desc') }}</p>
            </div>
            <div class="eco-card bubble-blue">
              <h4>{{ t('home.ecosystem.features.refresh.title') }}</h4>
              <p>{{ t('home.ecosystem.features.refresh.desc') }}</p>
            </div>
          </div>
        </div>
        <div class="eco-visual">
          <swiper
            :effect="'cards'"
            :grabCursor="true"
            :modules="swiperModules"
            :cardsEffect="{
              slideShadows: false,
              rotate: true,
              perSlideRotate: 2,
              perSlideOffset: 12
            }"
            :autoplay="{
              delay: 3000,
              disableOnInteraction: false,
            }"
            class="mini-swiper"
          >
            <swiper-slide v-for="(img, index) in miniProgramScreenshots" :key="index">
              <div class="phone-card">
                 <div class="phone-screen">
                    <img :src="img" :alt="'Screen ' + index" class="screen-shot">
                 </div>
              </div>
            </swiper-slide>
          </swiper>
        </div>
      </div>
    </section>

    <footer class="footer">
      <div class="main-container">
        <p>© 2024 UNMANNED SMART SYSTEM. SIMPLE & EFFICIENT.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import bossImg from '@/assets/macaron_boss.png'
import vibeImg from '@/assets/macaron_vibe.png'

// Swiper
import { Swiper, SwiperSlide } from 'swiper/vue'
import { EffectCards, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-cards'

// Images
import mpHome from '@/assets/miniProgram/首页.png'
import mpMap from '@/assets/miniProgram/地图选择店铺.png'
import mpShop from '@/assets/miniProgram/我的店铺列表.png'
import mpRoom from '@/assets/miniProgram/房间列表.png'
import mpBook from '@/assets/miniProgram/房间预定.png'

const swiperModules = [EffectCards, Autoplay]
const miniProgramScreenshots = [mpHome, mpMap, mpShop, mpRoom, mpBook]

const { locale, t, tm, rt } = useI18n()

const toggleLang = () => {
  locale.value = locale.value === 'zh' ? 'en' : 'zh'
}

const scrollNext = () => {
  document.getElementById('roles').scrollIntoView({ behavior: 'smooth' })
}

const particlesOptions = ref({
  background: { color: { value: '#fcfcfc' } },
  fpsLimit: 120,
  interactivity: {
    events: {
      onClick: { enable: true, mode: 'push' },
      onHover: { enable: true, mode: 'grab' },
      resize: true
    },
    modes: {
      push: { quantity: 4 },
      grab: { distance: 140, links: { opacity: 0.5 } }
    }
  },
  particles: {
    color: { value: ['#b3e5fc', '#ffccbc', '#c8e6c9', '#f8bbd0'] },
    links: { color: '#888', distance: 150, enable: true, opacity: 0.2, width: 1 },
    move: { direction: 'none', enable: true, outMode: 'bounce', speed: 1.2 },
    number: { density: { enable: true, area: 800 }, value: 40 },
    opacity: { value: 0.6 },
    shape: { type: 'circle' },
    size: { random: true, value: { min: 2, max: 6 } }
  },
  detectRetina: true
})
</script>

<style scoped lang="scss">
  *{
    box-sizing: border-box;
  }
.home-container {
  background: #fbfbfd;
  color: #2c3e50;
  font-family: 'Inter', -apple-system, system-ui, sans-serif;
  overflow-x: hidden;
  width: 100%;
}

#tsparticles {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.nav {
  position: fixed;
  top: 0;
  width: 100%;
  padding: 20px 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(15px);
  border-bottom: 1px solid #eee;
  
  .nav-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 40px;
  }
  
  .logo-group {
    display: flex;
    align-items: center;
    gap: 12px;
    .logo-icon {
      width: 32px;
      height: 32px;
      background: linear-gradient(45deg, #81ecec, #fab1a0);
      border-radius: 8px;
    }
    .logo-text { font-weight: 800; font-size: 1.2rem; color: #333; }
  }
  
  .links {
    display: flex;
    gap: 20px;
    align-items: center;
    .lang-toggle { color: #666; font-weight: 600; }
    .login-btn { 
      background: #333; 
      color: #fff; 
      padding: 10px 24px;
      font-weight: 600;
      border: none;
      &:hover { transform: scale(1.05); background: #000; }
    }
  }
}

.hero-section {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 10;
  padding: 120px 20px 60px;
  
  .hero-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 60px;
    padding: 0 40px;
    width: 100%;
    
    .hero-text-content {
      flex: 1;
      
      .hero-title {
        font-size: 3.5rem;
        font-weight: 900;
        line-height: 1.1;
        margin: 0;
        letter-spacing: -1px;
        
        span {
          display: block;
        }
        
        .mint { color: #55efc4; text-shadow: 2px 2px 0px rgba(0,0,0,0.05); overflow-wrap: break-word; }
        .peach { color: #fab1a0; text-shadow: 2px 2px 0px rgba(0,0,0,0.05); overflow-wrap: break-word; }
        .blue { color: #81ecec; text-shadow: 2px 2px 0px rgba(0,0,0,0.05); overflow-wrap: break-word; }
      }
      
      .hero-sub {
        font-size: 1.2rem;
        color: #576574;
        margin-top: 24px;
        font-weight: 500;
        max-width: 500px;
        width: 100%;
      }
      
      .hero-actions {
        display: flex;
        gap: 20px;
        margin-top: 40px;
      }
    }
    
    .hero-gallery {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      max-width: 500px;
      
      .scenario-card {
        padding: 10px;
        aspect-ratio: 1;
        border-radius: 24px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 16px;
        background: #fff;
        box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        cursor: pointer;
        border: 1px solid rgba(0,0,0,0.03);
        
        &:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 40px rgba(0,0,0,0.1);
        }
        
        .card-tag {
          font-weight: 700;
          font-size: 1rem;
          color: #333;
        }
        
        .card-icon {
          font-size: 2.5rem;
        }
        
        // 不同场景卡片颜色
        &.card-mj { 
          background: linear-gradient(135deg, #ffeaa7, #fab1a0); 
          .card-tag { color: #d63031; }
        }
        &.card-qp { 
          background: linear-gradient(135deg, #74b9ff, #0984e3); 
          .card-tag { color: #0984e3; }
        }
        &.card-yx { 
          background: linear-gradient(135deg, #55efc4, #00b894); 
          .card-tag { color: #00b894; }
        }
        &.card-dz { 
          background: linear-gradient(135deg, #a29bfe, #6c5ce7); 
          .card-tag { color: #6c5ce7; }
        }
        &.card-krc { 
          background: linear-gradient(135deg, #fd79a8, #e84393); 
          .card-tag { color: #e84393; }
        }
        &.card-ps { 
          background: linear-gradient(135deg, #fdcb6e, #e17055); 
          .card-tag { color: #e17055; }
        }
      }
    }
  }
}

.macaron-btn {
  padding: 16px 40px;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  border: none;
  transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  
  &.mint {
    background: #55efc4;
    color: #fff;
    &:hover { transform: translateY(-5px); box-shadow: 0 8px 25px rgba(85, 239, 196, 0.4); }
  }
  
  &.plain {
    background: #fff;
    color: #333;
    border: 2px solid #eee;
    &:hover { background: #fdfdfd; border-color: #ddd; }
  }
}

.roles-section {
  position: relative;
  z-index: 10;
  padding: 100px 0;
  
  .main-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
  }
  
  .section-title-group {
    text-align: center;
    margin-bottom: 60px;
    .title { font-size: 3rem; font-weight: 800; color: #333; }
    .subtitle { font-size: 1.2rem; color: #666; margin-top: 12px; }
  }
}

.roles-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  
  .role-card {
    background: #fff;
    border-radius: 32px;
    padding: 16px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.03);
    transition: all 0.4s ease;
    border-top: 8px solid transparent;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    
    &:hover {
      transform: translateY(-10px);
      box-shadow: 0 20px 50px rgba(0,0,0,0.06);
    }
    
    &.peach-border { border-top-color: #fab1a0; }
    &.mint-border { border-top-color: #55efc4; }
    &.blue-border { border-top-color: #81ecec; }
    
    .role-image-box {
      height: 240px;
      border-radius: 24px;
      overflow: hidden;
      margin-bottom: 24px;
      background: #f9f9f9;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      
      .role-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
      &:hover .role-img { transform: scale(1.05); }
      
      .svg-icon-placeholder { 
        font-size: 4rem; 
        background: linear-gradient(135deg, #e0faff, #81ecec);
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }
    
    .role-info {
      padding: 0 16px 16px;
      flex: 1;
      display: flex;
      flex-direction: column;
      
      .role-tag {
        font-size: 0.75rem;
        font-weight: 800;
        padding: 4px 12px;
        border-radius: 20px;
        align-self: flex-start;
        margin-bottom: 16px;
        text-transform: uppercase;
      }
      .tag-peach { background: #ffeff0; color: #fab1a0; }
      .tag-mint { background: #e9fbf6; color: #55efc4; }
      .tag-blue { background: #e2f9fd; color: #81ecec; }
      
      h3 { 
        font-size: 1.5rem; 
        margin: 0; 
        color: #333; 
        font-weight: 800; 
        min-height: 2rem; 
        display: flex; 
        align-items: center;
        overflow-wrap: break-word;
      }
      
      p { 
        color: #666; 
        margin-top: 12px; 
        line-height: 1.5; 
        font-size: 0.95rem; 
        min-height: 3rem;
        overflow-wrap: break-word;
      }
      
      .feature-dots {
        list-style: none;
        padding: 0;
        margin-top: auto;
        padding-top: 20px;
        li {
          font-size: 0.9rem;
          color: #444;
          margin-bottom: 10px;
          display: flex;
          align-items: flex-start;
          font-weight: 600;
          line-height: 1.4;
          &::before { content: '•'; margin-right: 10px; color: #ccc; flex-shrink: 0; }
        }
      }
    }
  }
}

.eco-section {
  position: relative;
  z-index: 10;
  padding: 100px 0;
  background: #fefefe;
  
  .eco-container {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 60px;
    padding: 0 40px;
  }
  
  .eco-text {
    flex: 1;
    .title { font-size: 2.8rem; font-weight: 800; color: #333; }
    .subtitle { font-size: 1.15rem; color: #666; margin-top: 12px; }
    
    .eco-list {
      margin-top: 40px;
      display: grid;
      gap: 16px;
      
      .eco-card {
        padding: 24px;
        border-radius: 20px;
        transition: transform 0.3s;
        &:hover { transform: translateX(10px); }
        
        h4 { font-size: 1.2rem; margin: 0; font-weight: 800; color: #333; }
        p { color: #666; margin-top: 8px; font-weight: 500; }
      }
      .bubble-mint { background: #e9fbf6; }
      .bubble-peach { background: #fff5f3; }
      .bubble-blue { background: #f0fbfc; }
    }
  }
  
  .eco-visual {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    perspective: 1000px;

    .mini-swiper {
      width: 320px;
      max-width: 90vw;
      height: 660px;
      
      .swiper-slide {
        border-radius: 40px;
        background: transparent;
      }
    }

    .phone-card {
      width: 100%;
      height: 100%;
      background: #1a1a1a;
      border-radius: 40px;
      padding: 12px;
      box-shadow: 0 30px 60px rgba(0,0,0,0.2);
      border: 4px solid #333;
      position: relative;
      overflow: hidden;
      
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%);
        pointer-events: none;
        z-index: 2;
      }
      
      &::after {
        content: '';
        position: absolute;
        top: 15px;
        left: 50%;
        transform: translateX(-50%);
        width: 80px;
        height: 25px;
        background: #000;
        border-radius: 20px;
        z-index: 10;
      }

      .phone-screen {
        width: 100%;
        height: 100%;
        background: #fff;
        border-radius: 32px;
        overflow: hidden;
        position: relative;
        box-shadow: inset 0 0 10px rgba(0,0,0,0.5);

        .screen-shot {
          width: 100%;
          height: 100%;
          object-fit: fill; 
          transition: transform 0.5s ease;
        }
      }
    }
  }
}

.footer {
  padding: 60px 0;
  text-align: center;
  
  .main-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
  }
  
  p { color: #adb5bd; font-size: 0.8rem; font-weight: 700; letter-spacing: 1px; }
}

@media (max-width: 900px) {
  .nav {
    padding: 15px 0;
    
    .nav-wrapper {
      padding: 0 20px;
    }
    
    .logo-text { font-size: 1rem; }
    
    .links {
      gap: 12px;
      .login-btn { padding: 8px 16px; font-size: 0.9rem; }
    }
  }
  
    .hero-wrapper {
    flex-direction: column;
    text-align: center;
    gap: 40px !important;
    padding: 0 20px;
    width: 100%;
    
    .hero-text-content {
      .hero-title {
        font-size: 2.5rem;
      }
      
      .hero-sub {
        margin: 24px auto 0;
        font-size: 1rem;
      }
      
      .hero-actions {
        justify-content: center;
        gap: 12px;
        
        .macaron-btn {
          padding: 12px 24px;
          font-size: 1rem;
        }
      }
    }
    
    .hero-gallery {
      max-width: 100% !important;
      grid-template-columns: repeat(3, 1fr) !important;
      gap: 12px;
    }
  }
  
  .roles-grid { grid-template-columns: 1fr; }
  .eco-container { flex-direction: column; text-align: center; }
  .eco-visual { 
    order: -1;
    .mini-swiper {
      width: 280px;
      height: 580px;
    }
  }
}

@media (max-width: 600px) {
  .nav {
    .nav-wrapper {
      padding: 0 10px;
    }
    
    .logo-group {
      gap: 8px;
      .logo-icon {
        width: 24px;
        height: 24px;
      }
      .logo-text { font-size: 0.9rem; }
    }
    
    .links {
      gap: 8px;
      .lang-toggle { font-size: 0.8rem; }
      .login-btn { padding: 6px 12px; font-size: 0.8rem; }
    }
  }
  
    .hero-wrapper {
    padding: 0 15px;
    gap: 30px !important;
    width: 100%;
    
    .hero-text-content {
      .hero-title {
        font-size: 2rem;
      }
      
      .hero-sub {
        font-size: 0.9rem;
      }
      
      .hero-actions {
        gap: 8px;
        .macaron-btn {
          padding: 10px 20px;
          font-size: 0.9rem;
        }
      }
    }
    
    .hero-gallery {
      grid-template-columns: repeat(2, 1fr) !important;
      gap: 10px;
    }
  }
  
  .roles-section {
    padding: 60px 0;
    
    .main-container {
      padding: 0 20px;
    }
    
    .section-title-group {
      margin-bottom: 40px;
      .title { font-size: 2rem; }
      .subtitle { font-size: 1rem; }
    }
  }
  
  .eco-section {
    padding: 60px 0;
    
    .eco-container {
      padding: 0 20px;
      gap: 30px;
    }
    
    .eco-text {
      .title { font-size: 2rem; }
      .subtitle { font-size: 1rem; }
      
      .eco-list {
        margin-top: 30px;
        gap: 12px;
        
        .eco-card {
          padding: 16px;
        }
      }
    }

    .eco-visual {
      .mini-swiper {
        width: 240px;
        height: 500px;
      }
      .phone-card {
        padding: 8px;
        border-width: 3px;
        &::after {
          width: 60px;
          height: 20px;
        }
      }
    }
  }
  
  .footer {
    padding: 40px 0;
  
    .main-container {
      padding: 0 20px;
    }
    
    p { font-size: 0.7rem; }
  }
}
</style>
