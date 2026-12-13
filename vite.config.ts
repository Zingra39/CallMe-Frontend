import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rolldownOptions: {
      output: {
        // Bibliotecas em chunks próprios: o bundle do app fica menor e o navegador mantém
        // as libs em cache entre deploys (elas mudam bem menos que o código do app).
        // `codeSplitting.groups` é o substituto do `manualChunks` no Vite 8 (Rolldown).
        codeSplitting: {
          // Prioridade maior para o Vue: sem isso, o grupo do PrimeVue leva junto o runtime do Vue,
          // do qual depende, e o chunk `vue` fica só com o vue-router.
          groups: [
            { name: 'vue', test: /node_modules[\\/](vue|vue-router|@vue)[\\/]/, priority: 20 },
            // O tema (Aura) traz o estilo de todos os componentes; separado, o chunk do PrimeVue cai bastante
            { name: 'primevue-theme', test: /node_modules[\\/]@primeuix[\\/]themes[\\/]/, priority: 15 },
            { name: 'primevue', test: /node_modules[\\/](primevue|@primeuix|@primevue)[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },
  server: {
    port: 5180,
    // Em dev o proxy deixa as chamadas na mesma origem. A API também libera a origem do front
    // via CORS (Cors:AllowedOrigins no appsettings.Development.json), para quem chamar direto
    proxy: {
      '/api': {
        target: process.env.VITE_API_TARGET ?? 'http://localhost:5293',
        changeOrigin: true,
      },
    },
  },
})
