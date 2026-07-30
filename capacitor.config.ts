import { defineConfig } from '@capacitor/cli'

export default defineConfig({
  appId: 'com.kebunkita.app',
  appName: 'KebunKita',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
})
