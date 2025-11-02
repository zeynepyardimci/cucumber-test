# Cypress & Cucumber Test Otomasyon Projesi

Bu proje, bir **Next.js / React** frontend uygulamasının (ve bu uygulamanın kullandığı backend API'sinin) test edilmesi için kapsamlı bir test otomasyon paketi içerir.

Test paketi iki ana bölümden oluşur:
1.  **Cypress:** E2E (Uçtan Uca) testleri ve API yanıtlarını *görselleştirmek* için kullanılır.
2.  **Cucumber (Ruby):** Davranış Odaklı Geliştirme (BDD) yaklaşımıyla, Gherkin dilinde yazılmış `*.feature` dosyalarını kullanarak API endpoint'lerini test eder.

---

## 🚀 Kullanılan Teknolojiler

* **Frontend (Test Edilen Uygulama):** Next.js / React
* **E2E & API Görselleştirme:** Cypress
* **BDD / API Testi:** Cucumber (Ruby)
* **Ruby Bağımlılıkları:** Bundler (`Gemfile`)
* **JS Bağımlılıkları:** npm (`package.json`)
* **API İstekleri (Ruby):** HTTParty
* **Demo Video Birleştirme:** FFmpeg

---

## 🛠️ Kurulum (Setup)

Projeyi yerel makinenizde çalıştırmak için hem Node.js hem de Ruby ortamlarının kurulu olması gerekir.

1.  **Proje kodunu indirin (clone):**
    ```bash
    git clone [https://github.com/zeynepyardimci/cucumber-test.git](https://github.com/zeynepyardimci/cucumber-test.git)
    cd cucumber-test
    ```

2.  **JavaScript bağımlılıklarını yükleyin (Cypress, Next.js vb.):**
    ```bash
    npm install
    ```

3.  **Ruby bağımlılıklarını yükleyin (Cucumber, HTTParty vb.):**
    * (Önce [Ruby](https://rubyinstaller.org/) ve `gem install bundler` komutu ile Bundler'ın yüklü olduğundan emin olun)
    ```bash
    bundle install
    ```

---

## 🧪 Testleri Çalıştırma

### 1. Cypress Testleri (Görsel API Testleri / E2E)

Bu komut, `cypress/e2e` klasöründeki tüm `*.cy.js` dosyalarını çalıştırır ve `cypress/videos` klasörüne video kayıtları oluşturur.

```bash
# Testleri 'headless' (arkaplanda) çalıştırmak için:
npx cypress run

# Testleri interaktif 'headed' modda (Test Runner arayüzü ile) çalıştırmak için:
npx cypress open
```
---
### 2. Cucumber Testleri (API Davranış Testleri)
Bu komut, features klasöründeki tüm *.feature dosyalarını okur ve step_definitions içindeki Ruby kodlarıyla eşleştirerek API'yi test eder.

```bash
bundle exec cucumber
```
---
## 📹 Demo Videosu Oluşturma
Bu proje, tüm Cypress testlerinden tek bir demo videosu oluşturmak için yapılandırılmıştır:

Videoları Oluşturun:

Tüm Cypress testlerini çalıştırın (npx cypress run).

cypress.config.js dosyasındaki videoUploadOnPasses: true ayarı sayesinde tüm başarılı testlerin videoları cypress/videos altına kaydedilecektir.

Test kodlarındaki cy.wait() komutları, videoların daha yavaş ve anlaşılır olmasını sağlar.

Videoları Birleştirin (FFmpeg ile):

cypress/videos klasörüne gidin:

```bash
cd cypress/videos
```
file_list.txt dosyasının videoları doğru sırada içerdiğinden emin olun.
FFmpeg birleştirme komutunu çalıştırın:

```bash
ffmpeg -f concat -safe 0 -i file_list.txt -c copy all_tests_final.mp4
```
---
## © 2025 Tüm hakları saklıdır.
