# DersAta

Okullar için haftalık **ders programı**, **nöbet çizelgesi**, **vekil öğretmen** ve **aylık öğretmen puantajı** hazırlayan, tek dosyalık, çevrimdışı çalışabilen web uygulaması.

Kurulum gerektirmez; tarayıcıda açılır, telefona ve bilgisayara uygulama gibi yüklenebilir. Veriler kullanıcının kendi cihazında kalır, hiçbir sunucuya gönderilmez.

> Ayrıntılı anlatım için: [Kullanım Kılavuzu](KULLANIM_KILAVUZU.md)

## Özellikler

**Ders programı**
- Öğretmen, sınıf, derslik ve ders yükü girişi; Excel/CSV'den içe aktarma
- Otomatik yerleştirme (çözücü); çözmeden önce kesin engelleri uyarır, yerleşmeyen dersin nedenini yazar
- Öğretmen kuralları: boş gün, günlük en çok ders, iki ders arası boşluk sınırı, haftada en çok gün
- Öğretmen saat tercihleri: kapalı (✕), tercih (♥), kaçınılır (~)
- Blok ders (2+2+1 gibi), okul geneli yasak saatler
- Seçmeli ve seviye grupları, eş etiketle aynı saatte yerleşen dersler, birden fazla öğretmenli ve çok derslikli dersler, ortak dersler
- Sınıfa özel saat aralığı (sabahçı/öğlenci için ikili öğretim)
- Ders saatleri ve teneffüs tanımı
- Elle yerleştirme, kilitleme, geri al / ileri al (80 adım)
- Program denetimi ve tercih raporu

**Nöbet**
- Nöbet yerleri ve yer başına kişi sayısı tanımı
- Ders programına göre, adil ve dengeli otomatik dağıtım
- Hücre bazlı kilitleme ve elle düzenleme

**Vekil ve puantaj**
- Aylık devam çizelgesi (çalıştı, raporlu, izinli, görevli, tatil)
- Boş kalan her ders saati için sıralı vekil önerisi, günü tek tıkla doldurma
- İmza sütunlu günlük vekil çizelgesi
- Planlanan ve fiili ders saati, vekil saati, nöbet sayısı
- Ayı kilitleme: kilitlenen ayın rakamları, o andaki program ve nöbetle saklanır
- Resmî tatiller hazır gelir (sabit tatiller ve 2026–2027 dini bayramları)

**Çıktı ve yedek**
- Sınıf, öğretmen ve derslik çarşafları; tek tek ya da toplu yazdırma / PDF
- Excel çıktıları: çarşaflar, e-Okul için şube şube liste, nöbet, vekil, puantaj
- JSON yedek, adlandırılmış yedekler

**Genel**
- Mobil uyumlu arayüz, açık ve koyu tema
- PWA: ana ekrana eklenir, internetsiz çalışır
- Çözücü arka planda (Web Worker) çalışır, sayfa donmaz

## Dosyalar

| Dosya | Görevi |
|---|---|
| `DersAta.html` | Uygulamanın tamamı (arayüz, çözücü, tüm mantık) |
| `manifest.webmanifest` | PWA bilgileri |
| `sw.js` | Çevrimdışı çalışma (servis çalışanı) |
| `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `icon-180.png` | Uygulama ikonları |

## Kurulum

### GitHub Pages ile yayınlama

1. Yukarıdaki dosyaların **hepsini** deponun aynı klasörüne yükleyin. `DersAta.html` dosyasının adını değiştirmeyin; manifest ve `sw.js` bu adı bekler.
2. Depoda **Settings → Pages** bölümünden yayın kaynağını seçin (ör. `main` dalı, `/ (root)`).
3. Uygulamaya şu adresten ulaşın:
   `https://<kullanici-adi>.github.io/<depo-adi>/DersAta.html`

Adresi kısa tutmak isterseniz `DersAta.html` dosyasının bir kopyasını `index.html` olarak da ekleyebilirsiniz; ancak PWA olarak yüklemeyi `DersAta.html` adresinden yapın.

### Yerelde çalıştırma

`DersAta.html` dosyasını tarayıcıda açmak yeterlidir. Ancak `file://` adresinde servis çalışanı ve uygulama olarak yükleme çalışmaz. Tam özellik için yerel bir sunucu kullanın:

```bash
python3 -m http.server 8080
# tarayıcıda: http://localhost:8080/DersAta.html
```

### Uygulama olarak yükleme

- **Bilgisayar (Chrome / Edge / Brave):** adres çubuğundaki yükle simgesi ya da üstteki **Yükle** düğmesi
- **Android (Chrome):** menü → *Uygulamayı yükle* / *Ana ekrana ekle*
- **iPhone / iPad (Safari):** Paylaş → *Ana Ekrana Ekle*

Yeni bir sürümü yayınladıktan sonra uygulama ilk açılışta güncel dosyayı ağdan alır, internet yoksa önbellekten açılır.

## Veri ve gizlilik

- Tüm veriler tarayıcının `localStorage` alanında, **cihaz başına** tutulur. Sunucu, hesap ya da senkronizasyon yoktur.
- Tarayıcı verilerini temizlerseniz kayıtlar silinir. **Düzenli olarak JSON yedeği alın** (Yedek sekmesi). Başka cihaza geçerken de JSON dosyasını kullanın.
- Excel (`.xlsx`) içe aktarma ve çıktısı için kütüphane ilk kullanımda internetten yüklenir (cdnjs). İnternet yoksa CSV kullanılabilir; CSV çıktısı ve içe aktarması çevrimdışı çalışır.

## Başarım notu

Çözücüyü rastgele üretilmiş okul verileriyle denedik (Node üzerinde, uygulamanın kendi çözücü koduyla):

| Senaryo | Ders saati | Sonuç |
|---|---|---|
| 17 öğretmen, 8 sınıf | 272 | ilk denemede tamamı yerleşti, ~26 ms |
| 51 öğretmen, 28 sınıf | 952 | ilk denemede tamamı yerleşti, ~60–150 ms |
| 85 öğretmen, 48 sınıf | 1632 | ilk denemede tamamı yerleşti, ~155 ms |

Bunlar yapay verilerdir. Çözücü sezgisel bir yöntemdir; her kural kümesi için çözüm bulacağı garanti edilmez. Çözüm bulunamazsa uygulama yerleşmeyen dersleri ve nedenlerini gösterir.

## Bilinen sınırlar

- Bir okul/kurum verisi tutulur (çoklu okul yönetimi yok).
- En çok 7 gün ve günde 14 ders saati tanımlanabilir.
- Nöbet dağıtımında zaman dilimi (sabah/öğlen) yoktur.
- Ek ders ücreti hesaplanmaz; puantaj ders saati ve gün sayılarını verir.
- e-Okul'a doğrudan aktarım yoktur; şube şube liste Excel olarak alınır.
- Tatil tarihlerindeki dini bayramlar yalnızca 2026 ve 2027 için hazırdır; diğer günleri puantajda gün başlığına tıklayarak işaretleyebilirsiniz.

## Katkı

Hata bildirimi ve öneriler için depoda *Issue* açabilirsiniz. Uygulama tek bir HTML dosyasıdır; değişiklik yaparken `sw.js` içindeki `CACHE` adını artırmanız, eski önbelleğin temizlenmesini sağlar.

## Lisans

Bu depo için bir lisans henüz belirtilmedi. Kullanım koşullarını netleştirmek için depoya bir `LICENSE` dosyası ekleyin.
