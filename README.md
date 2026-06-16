# Sınav Quiz Uygulaması

Bu proje, Vanilla JavaScript (saf JS), HTML ve modern CSS kullanılarak geliştirilmiş, son derece hafif, dinamik ve genişletilebilir bir Quiz (Bilgi Yarışması) uygulamasıdır. 

Uygulamanın temel amacı; geliştiricilerin sisteme çok hızlı bir şekilde yeni soru setleri ekleyebilmesi ve kullanıcıların bu soruları şık, "premium" ve akıcı bir arayüzde (Dark Mode & Glassmorphism) çözebilmesidir.

![Quiz App Preview](https://via.placeholder.com/800x400.png?text=Sinav+Quiz+App)

## Özellikler

* **Modüler Yapı**: ES6 modülleri sayesinde soru setleri birbirine karışmaz, kod çok daha temiz ve yönetilebilirdir.
* **Dinamik Arayüz**: Sisteme yeni bir ders eklediğiniz an ana menüde o derse ait eşsiz renkli (gradient) bir buton otomatik oluşturulur.
* **Tümünü Karıştır**: Sistemdeki tüm soru havuzlarını tek bir teste birleştirerek genel deneme formatı yaratır (Eğer 1'den fazla ders varsa otomatik görünür).
* **Alt Madde (Öncül) Desteği**: Sorular sadece düz metin olmak zorunda değildir. Roma rakamlı veya alt maddeli sorular için özel destek bulunur.
* **Bağımlılık Yok**: React, Vue, Tailwind veya dış bir kütüphane/paketleyici (bundler) kullanılmamıştır. Saf web teknolojileridir.

---

## 🚀 Nasıl Çalıştırılır?

Bu uygulama ES6 modülleri (`type="module"`) kullanmaktadır. Bu nedenle `index.html` dosyasını tarayıcıda doğrudan (`file:///...`) çift tıklayarak **açmamanız** önerilir (CORS engeline takılır).

1. Proje dizinini VS Code ile açın.
2. [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) eklentisini indirin.
3. `index.html` dosyasına sağ tıklayıp **"Open with Live Server"** seçeneğini seçin.
4. Veya Netlify, Vercel, GitHub Pages gibi ücretsiz bir hosting servisine doğrudan klasörü yükleyin.

---

## 🛠 Proje Yapısı

```
sinav-quizz/
│
├── index.html       # Uygulama iskeleti
├── style.css        # Modern, koyu tema ve animasyonlar
├── app.js           # Uygulamanın beyni, Quiz mantığı ve olay dinleyicileri
├── questions.js     # Tüm ders modüllerini birleştiren (Manifest) dosya
│
└── edebiyat.js      # ÖRNEK VERİ: Edebiyat sorularını barındıran modül
└── inklap.js        # ÖRNEK VERİ: İnkılap sorularını barındıran modül
```

---

## 📚 Soru Dosyaları ve Obje Yapısı

Projede bulunan `edebiyat.js` ve `inklap.js` dosyaları **sadece birer örnek ders dosyasıdır**. Kendi derslerinizi de aynı şablonda oluşturabilirsiniz.

Bir soru seti her zaman bir **Array (Dizi)** içinde tutulan JS **Objelerinden** oluşur ve sayfanın en sonunda dışa aktarılır (`export default`).

### Standart Bir Soru Objesi
```javascript
{
  soru: "Aşağıdakilerden hangisi bir isim cümlesidir?",
  secenekler: [
    "A) Kurallı cümledir.",
    "B) Fiil cümlesidir.",
    "C) İsim cümlesidir.",
    "D) Olumlu cümledir."
  ],
  cevap: "C) İsim cümlesidir."
}
```
* `soru`: Kullanıcıya gösterilecek soru metni.
* `secenekler`: Bir dizi halinde cevap seçenekleri.
* `cevap`: Doğru olan seçeneğin metni (Seçenekler dizisindeki metinle **birebir aynı** olmalıdır).

### Alt Maddeli (Öncüllü) Soru Objesi
Eğer sorunun kökünden önce numaralandırılmış bilgiler/öncüller vermek isterseniz `maddeler` parametresini kullanabilirsiniz:

```javascript
{
  soru: "Yukarıda özellikleri verilen edebi akım aşağıdakilerden hangisidir?",
  maddeler: [
    "I. Akıl ve sağduyuya önem verirler.",
    "II. Eski Yunan ve Latin edebiyatını örnek alırlar.",
    "III. Konuya değil, konunun işlenişine önem verirler."
  ],
  secenekler: [
    "A) Romantizm",
    "B) Klasisizm",
    "C) Realizm",
    "D) Sembolizm"
  ],
  cevap: "B) Klasisizm"
}
```
Uygulama, objenin içerisinde `maddeler` adında bir Array bulursa bunu otomatik olarak sorunun hemen altında şık bir listeyle görselleştirir.

---

## ➕ Yeni Bir Ders/Soru Seti Nasıl Eklenir?

Sistemi yeni sorular eklemek için yormadan, tamamen modüler bir yapı kuruldu:

1. Ana dizine yeni bir JS dosyası oluşturun (Örn: `matematik.js`).
2. Sorularınızı yukarıdaki objeye uygun olarak dizi halinde girin ve en altta `export default` ile dışa aktarın:
   ```javascript
   const matematikSorulari = [ ...sorularınız... ];
   export default matematikSorulari;
   ```
3. `questions.js` dosyasını açın ve yeni dosyanızı içe aktarıp listeye ekleyin:
   ```javascript
   // questions.js
   import edebiyatSorulari from './edebiyat.js';
   import finalSorulari from './inklap.js';
   import matematikSorulari from './matematik.js'; // Yeni ders eklendi

   export const questionModules = [
     { id: "edebiyat",  title: "Sadece Edebiyat", icon: "📚", questions: edebiyatSorulari },
     { id: "inklap",    title: "Sadece İnkılap",  icon: "🏛️", questions: finalSorulari },
     { id: "matematik", title: "Matematik",       icon: "📐", questions: matematikSorulari } // Yeni Buton eklendi
   ];
   ```

Tebrikler! Ana menüde yepyeni ve premium renkli bir "Matematik" butonu kendiliğinden belirecek ve sorular testte çözülebilir hale gelecektir.
