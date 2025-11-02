const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: 'http://localhost:3000', // veya frontend'inizin adresi
    video: true, // Video kaydını etkinleştir
    videoUploadOnPasses: true, // Başarılı testlerde de video yükle
    // Videoyu sıkıştırmayı kapat (Kalite artar, dosya boyutu artar)
    videoCompression: false,
  },
});