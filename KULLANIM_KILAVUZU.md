# DersAta Kullanım Kılavuzu

Bu kılavuz, DersAta ile ders programı, nöbet çizelgesi, vekil ve puantaj hazırlamayı adım adım anlatır. Kurulum ve genel bilgi için [README](README.md) dosyasına bakın.

## İçindekiler

1. [Başlarken](#1-başlarken)
2. [Arayüze genel bakış](#2-arayüze-genel-bakış)
3. [Hızlı başlangıç: ilk programı 10 adımda hazırlama](#3-hızlı-başlangıç-ilk-programı-10-adımda-hazırlama)
4. [Veri sekmesi](#4-veri-sekmesi)
5. [Kurallar sözlüğü](#5-kurallar-sözlüğü)
6. [Program sekmesi](#6-program-sekmesi)
7. [Çarşaf sekmesi](#7-çarşaf-sekmesi)
8. [Nöbet sekmesi](#8-nöbet-sekmesi)
9. [Puantaj sekmesi ve vekil çizelgesi](#9-puantaj-sekmesi-ve-vekil-çizelgesi)
10. [Denetim sekmesi](#10-denetim-sekmesi)
11. [Yedek sekmesi](#11-yedek-sekmesi)
12. [Yazdırma ve PDF](#12-yazdırma-ve-pdf)
13. [Telefonda kullanım](#13-telefonda-kullanım)
14. [Sık karşılaşılan durumlar ve çözümleri](#14-sık-karşılaşılan-durumlar-ve-çözümleri)
15. [İpuçları](#15-ipuçları)
16. [Sınırlamalar](#16-sınırlamalar)

---

## 1. Başlarken

### Açmak
DersAta bir web uygulamasıdır. Yayınlandığı adresi (örneğin GitHub Pages adresini) tarayıcıda açın. Kurulum, hesap ya da şifre gerekmez.

### Uygulama olarak yüklemek (isteğe bağlı)
- **Bilgisayar:** Chrome/Edge'de adres çubuğundaki yükle simgesine ya da üst çubuktaki **Yükle** düğmesine tıklayın.
- **Android:** Chrome menüsü → *Uygulamayı yükle* / *Ana ekrana ekle*.
- **iPhone/iPad:** Safari'de Paylaş → *Ana Ekrana Ekle*.

Yüklenen uygulama internet olmadan da açılır.

### Verileriniz nerede?
Tüm bilgiler **kullandığınız cihazdaki tarayıcıda** saklanır. Sunucuya gönderilmez. Bu şu anlama gelir:

- Aynı veriyi başka bilgisayar veya telefonda görmek için **JSON yedeği** alıp oraya yüklemelisiniz.
- Tarayıcı verilerini (site verileri, çerezler) temizlerseniz kayıtlar silinir.
- Her önemli aşamadan sonra [yedek alın](#11-yedek-sekmesi).

---

## 2. Arayüze genel bakış

Üstte DersAta simgesi, yedi sekme ve sağda **↶ Geri al / ↷ İleri al** düğmeleri bulunur. Telefonda sekmeler ekranın altında yer alır.

| Sekme | Ne için kullanılır |
|---|---|
| **Veri** | Okul yapısı, öğretmen, sınıf, derslik ve ders yükü girişi |
| **Program** | Otomatik yerleştirme ve tek tek sınıf/öğretmen/derslik programı |
| **Çarşaf** | Tüm sınıf, öğretmen veya dersliklerin tek tabloda görünümü |
| **Nöbet** | Nöbet yerleri ve nöbet dağıtımı |
| **Puantaj** | Aylık devam, vekil çizelgesi ve puantaj özeti |
| **Denetim** | Kapasite kontrolü, kural ihlalleri, tercih raporu, yerleşmeyen dersler |
| **Yedek** | Yedekleme, içe aktarma, Excel çıktıları, toplu yazdırma |

**Geri al / İleri al** son 80 değişikliği kapsar. Yanlışlıkla silme ya da yerleştirmeyi geri almak için kullanın.

Her değişiklik anında otomatik kaydedilir; ayrıca kaydet düğmesi yoktur.

---

## 3. Hızlı başlangıç: ilk programı 10 adımda hazırlama

1. **Yedek** sekmesinde okul adını, **Veri** sekmesinde gün sayısını (genellikle 5) ve günlük ders saati sayısını girin.
2. İsterseniz ders saatlerini ve teneffüsü tanımlayın.
3. Okul genelinde ders yapılmayacak saatler varsa **yasak saatleri** işaretleyin.
4. **Öğretmenleri** ekleyin (elle ya da Excel/CSV ile).
5. **Sınıfları** ve **derslikleri** ekleyin.
6. **Dersleri** ekleyin: sınıf, ders adı, öğretmen, haftalık saat. Gerekirse blok, grup, derslik bilgisini girin.
7. Öğretmenlerin **kapalı günlerini ve saatlerini**, günlük sınırlarını belirleyin.
8. **Denetim** sekmesinde *Çözüm Öncesi Kapasite Kontrolü*'ne bakın. Kesin engel varsa (ör. bir öğretmenin yükü sığmıyor) önce onu düzeltin.
9. **Program** sekmesinde **Otomatik Çöz**'e basın. Yerleşmeyen ders kalırsa nedenini okuyup veriyi veya elle yerleşimi düzeltin.
10. **Denetim** sekmesinde sorun kalmadığını doğrulayın, **Yedek** sekmesinden JSON yedeği alın ve çıktıları yazdırın / Excel olarak indirin.

Ardından **Nöbet** ve **Puantaj** sekmelerini kullanabilirsiniz.

---

## 4. Veri sekmesi

### 4.1 Okul bilgileri
**Okul adı** [Yedek sekmesinde](#111-okul-ve-görünüm) girilir ve yazdırılan çıktıların başlığında görünür. Veri sekmesinde şunlar ayarlanır:

- **Gün sayısı:** 1 ile 7 arasında. Hafta içi okullarda 5.
- **Günlük ders saati:** Bir günde en çok kaç ders saati olduğu (en çok 14).

### 4.2 Yasak saatler
Okul genelinde hiç ders yapılmaması gereken saatleri tablodan işaretleyin (ör. cuma öğleden sonra, ortak toplantı saati). Hücreye tıklayınca saat yasaklanır, tekrar tıklayınca açılır. Çözücü bu saatlere ders koymaz; elle yerleştirmeye de izin vermez.

### 4.3 Ders saatleri ve teneffüs
1. **İlk ders**, **ders süresi (dk)** ve **teneffüs süresi (dk)** değerlerini girin.
2. **Saatleri oluştur** düğmesine basın. Her ders saatinin başlangıç ve bitişi hesaplanır.
3. Gerekirse tek tek saatleri elle değiştirin (örneğin öğle arası için ilgili saatin başlangıcını ileri alın). Saatler arasındaki teneffüs süresi kutucuğun yanında görünür.

Girilen saatler, çarşaf ve programlarda ders numarasının altında gösterilir. **Temizle** ile tanım silinir. Bu bilgi yalnızca görünümü etkiler; çözücü saat numaralarıyla çalışır.

### 4.4 Öğretmenler
Her öğretmen için:

| Alan | Anlamı |
|---|---|
| **Ad Soyad** | Listelerde ve çıktılarda görünen ad |
| **Kısa ad** | Sınıf çarşafındaki ders kutularında gösterilen kısaltma (boşsa ad yazılır) |
| **Günlük en çok** | Bir günde verebileceği en çok ders saati (0 veya boş = sınırsız) |
| **İki ders arası boşluk** | Bir gün içinde ilk ve son ders arasındaki toplam boş saat sayısının üst sınırı (boş = sınırsız) |
| **Haftada en çok gün** | Derse gireceği en çok gün sayısı (boş = sınırsız) |
| **Boş günler** | İşaretlenen günlerde ders verilmez |
| **Saatler** | Gün ve saat bazında tercihler (aşağıya bakın) |

**Saatler** düğmesi bir pencere açar. Bir hücreye her tıklayışta durum şu sırayla değişir:

> **Boş → ✕ Kapalı → ♥ Tercih → ~ Kaçınılır → Boş**

- **✕ Kapalı:** O saatte ders **kesinlikle** yerleştirilmez.
- **♥ Tercih:** Çözücü mümkünse dersi bu saatlere yerleştirmeye çalışır.
- **~ Kaçınılır:** "Olmasa iyi olur" saatidir. Çözücü bu saatlerden kaçınır; yer bulunamazsa ders yine de oraya konabilir ve **Denetim → Tercih Raporu**'nda listelenir.

Bir öğretmen silinirse, o öğretmene bağlı ders varsa onay istenir.

### 4.5 Sınıflar
- **Ad:** Örneğin `9-A`.
- **Saat (ilk–son):** Sınıfın ders alabileceği ders saati aralığı. İkili öğretimde sabahçı sınıf için `1–6`, öğlenci sınıf için `7–12` gibi yazın. `0` ya da boş: tüm gün. Çözücü sınıfı bu aralığın dışına yerleştirmez; sınıf görünümünde aralık dışındaki saatler taralı gösterilir.
- **Gruplar:** Sınıfı bölen grupları tanımlar (aşağıya bakın).

#### Gruplar nasıl kullanılır?
Aynı sınıfın öğrencileri bazı derslerde ayrı gruplara bölünüyorsa (Almanca/Fransızca seçmeli, seviye grupları vb.):

1. Sınıfın yanındaki **Gruplar** düğmesine basın.
2. Grup adlarını virgülle yazın: `Almanca, Fransızca` ya da `A1, A2, B1`. **Kaydet**.
3. **Dersler** tablosunda ilgili derslerin **Grup** alanından grubu seçin.

Farklı gruplara ait dersler **aynı saatte** yerleşebilir. Grubu boş olan ders, sınıfın tamamına yapılan derstir ve sınıfın hiçbir başka dersiyle aynı saatte olamaz. Aynı saatte yapılması **gereken** grup derslerine (ör. Almanca ile Fransızca) aynı **Eş Etiketi** verin.

Bir sınıf silinirse o sınıfın dersleri de silinir; bu yüzden onay istenir.

### 4.6 Derslikler
Laboratuvar, atölye, spor salonu gibi ortak kullanılan alanları ekleyin. Bir derse derslik atanırsa, o derslik aynı saatte başka derste kullanılamaz. Dersliği olmayan (kendi sınıfında işlenen) dersler için derslik seçmeyin.

### 4.7 Dersler (ders yükü)
Her satır bir derstir:

| Alan | Anlamı |
|---|---|
| **Sınıf** | Dersin verildiği sınıf |
| **Ders** | Ders adı |
| **Öğretmen** | Bir ya da birden fazla öğretmen (ortak yürütülen dersler için) |
| **Derslik** | İsteğe bağlı. Yanındaki **+ 2. derslik** ile ikinci bir derslik de seçilebilir; iki derslik de o saatte dolu sayılır |
| **Saat** | Haftalık ders saati |
| **Blok** | Dersin nasıl bölüneceği: `2+2+1`, `2,2,1` ya da `2`. Toplam haftalık saate eşit olmalıdır; değilse her saat ayrı yerleştirilir |
| **Grup** | Sınıf grubu (bkz. 4.5). Listeden seçilir, yazılabilir |
| **Eş Etiket** | Aynı etiketi taşıyan dersler birlikte, aynı saatte yerleştirilir |
| **Ortak** | İşaretlenirse, aynı Eş Etiketi taşıyan ortak derslerde öğretmen ve derslik çakışması sayılmaz |

Üstteki arama kutusu ve filtrelerle dersler süzülebilir.

#### Blok ders
`2+2+1` yazılan beş saatlik bir ders, bir günde ardışık 2 saat, başka bir günde ardışık 2 saat ve başka bir günde 1 saat olarak yerleştirilir. Çözücü bloğu bölmeden, ardışık saatlere koyar.

#### Eş etiket
Birden fazla dersin aynı saatte yapılması gerektiğinde kullanılır. Örneğin 9-A'da seçmeli Almanca ile Fransızca: her ikisine `A-SEC1` yazarsanız aynı saat(ler)e birlikte yerleşir. Blokları olan derslerde ilk blok ilk blokla, ikinci blok ikinciyle eşleşir.

#### Ortak ders
İki ya da daha fazla **şube** aynı öğretmenle aynı saatte birleşik ders yapıyorsa (ör. 10-A ve 10-B birlikte konferans):

1. Her şube için ayrı ders satırı oluşturun (aynı öğretmen, aynı saat sayısı).
2. Hepsine **aynı Eş Etiketi** verin.
3. Hepsinde **Ortak** kutusunu işaretleyin.

Bu durumda öğretmen ve derslik çakışma sayılmaz; öğretmenin yükünde ve puantajda o saat **bir kez** sayılır.

### 4.8 İçe aktarma
Öğretmen, sınıf, derslik ve ders yükü listelerini [Yedek sekmesinden](#11-yedek-sekmesi) Excel veya CSV ile toplu yükleyebilirsiniz.

---

## 5. Kurallar sözlüğü

| Kural | Türü | Açıklama |
|---|---|---|
| Yasak saat | Kesin | Okul genelinde ders yok |
| Öğretmen boş günü | Kesin | O gün ders yok |
| Öğretmen ✕ saati | Kesin | O saatte ders yok |
| Günlük en çok ders | Kesin | Günlük ders saati üst sınırı |
| İki ders arası boşluk | Kesin | Günlük toplam boş saat üst sınırı |
| Haftada en çok gün | Kesin | Derse girilen gün sayısı üst sınırı |
| Öğretmen çakışması | Kesin | Bir öğretmen aynı saatte iki yerde olamaz (ortak ders hariç) |
| Sınıf çakışması | Kesin | Bir sınıfın aynı saatte iki dersi olamaz (farklı gruplar hariç) |
| Derslik çakışması | Kesin | Bir derslik aynı saatte iki derse verilemez (ortak ders hariç) |
| Sınıf saat aralığı | Kesin | Sınıf yalnızca belirlenen saatlerde ders alır |
| ♥ Tercih | Yumuşak | Çözücü bu saatlere yönelir |
| ~ Kaçınılır | Yumuşak | Çözücü bu saatlerden kaçınır |
| Ders dağılımı | Yumuşak | Çözücü aynı dersi mümkünse farklı günlere dağıtır |

"Kesin" kurallar çözücü ve elle yerleştirme sırasında ihlal edilmez (elle yerleştirmede uyarı çıkar ve onayınız istenir). "Yumuşak" kurallar yer bulunamadığında esnetilebilir.

---

## 6. Program sekmesi

### 6.1 Görünüm
Üstteki seçiciden **Sınıf**, **Öğretmen** ya da **Derslik** görünümünü ve ilgili kaydı seçin. Tablo, seçilen kaydın haftalık programını gösterir. Taralı hücreler yasak/kapalı saatlerdir; kırmızı çerçeveli hücreler kural ihlali içerir.

### 6.2 Otomatik Çöz
1. **Otomatik Çöz** düğmesine basın.
2. Kesin bir kapasite engeli varsa uygulama önce uyarır; yine de devam edebilirsiniz.
3. Çözücü, bilgisayarınızın çekirdeklerine göre en çok 4 işçiyle yaklaşık 3 saniye çalışır; **sayfa donmaz**. Tüm dersler yerleşirse süre dolmadan biter. Birden çok deneme yapılır, en az dersi yerleşmeden bırakan sonuç alınır.
4. 🔒 **Kilitli** yerleşimler korunur; çözücü yalnızca kilitsiz dersleri yeniden yerleştirir.
5. Sonuç beğenilmezse **↶** ile geri alıp tekrar çözdürebilirsiniz; her çalıştırma farklı bir sonuç üretebilir.

Çözücü sezgisel bir yöntemdir; her veri için çözüm bulacağı garanti değildir. Yerleşmeyen dersler **Program** ve **Denetim** sekmesinde nedenleriyle listelenir.

**Kilitsizleri Temizle:** Kilitli olmayan tüm yerleşimleri siler (kilitliler kalır). Baştan çözdürmek için kullanışlıdır.

### 6.3 Elle yerleştirme ve düzenleme
Bir hücreye tıklayınca pencere açılır:

- **Yerleştirilebilecek dersler** listelenir; seçerseniz ders o saate konur.
- Yerleşmiş bir ders için **Kilitle / Kilidi aç** ve **Kaldır** seçenekleri bulunur.
- Kural ihlali oluşturacak bir yerleştirmede uygulama nedenini yazar ve onay ister; onaylarsanız ders yine de konur ve kırmızı işaretlenir.

Kilitli (🔒) bir ders otomatik çözümde yerinden oynamaz. Elle yaptığınız yerleşimleri kilitleyerek koruyun.

### 6.4 Yerleşmeyen dersler
Programın altında, tam yerleşemeyen derslerin listesi ve kalan saat sayısı görünür. **Neden** sütunu en olası engeli söyler (öğretmenin boş saati kalmamış, sınıf dolu, derslik dolu, blok sığmıyor vb.). Genellikle çözüm; öğretmenin boş gününü açmak, bir ✕ saatini kaldırmak, derslik eklemek ya da bloğu bölmektir.

---

## 7. Çarşaf sekmesi

Tüm öğretmenlerin, sınıfların ya da dersliklerin haftalık programı tek tabloda yan yana görünür.

- Üstteki düğmelerle **Öğretmenler / Sınıflar / Derslikler** arasında geçin.
- **A− / A+** ile tablo küçültülür veya büyütülür.
- Hücreye tıklayarak Program sekmesindekiyle aynı şekilde yerleştirme/kilitleme yapabilirsiniz.
- **Yazdır** ile çarşafı yazdırın veya PDF'e çevirin (yatay sayfa önerilir).
- Telefonda tabloyu parmakla yatay kaydırın; ilk sütun sabit kalır.

Sınıf çarşafındaki ders kutularında öğretmenin **kısa adı** görünür.

---

## 8. Nöbet sekmesi

### 8.1 Nöbet yerlerini tanımlama
**+ Yer Ekle** ile koridor, bahçe, kantin gibi yerleri girin. Her yer için **aynı anda nöbetçi olacak kişi sayısı** belirtilir.

### 8.2 Otomatik dağıtım
**Adil Nöbet Dağıt** düğmesi:

- Öğretmenleri **ders programına göre** dağıtır: o gün hiç dersi olmayan ya da boş günü olan öğretmene nöbet yazmaz (ders programı henüz girilmemişse herkes uygun sayılır).
- Nöbet sayılarını öğretmenler arasında **dengeli** tutar.
- Bir öğretmene aynı gün birden fazla yer vermez.
- 🔒 **Kilitli** nöbetleri korur.

### 8.3 Elle düzenleme
Bir nöbet hücresine tıklayarak öğretmen atayabilir, çıkarabilir ya da nöbeti kilitleyebilirsiniz. Öğretmen başına toplam nöbet sayıları tabloda görünür; böylece dengeyi kontrol edebilirsiniz.

### 8.4 Çıktı
**Yazdır** ile nöbet çizelgesini yazdırın; Excel çıktısı için **Yedek** sekmesindeki **Nöbet Çizelgesi** düğmesini kullanın.

---

## 9. Puantaj sekmesi ve vekil çizelgesi

Bu sekme ay bazında çalışır. Üstten **ayı seçin**.

### 9.1 Devam durumu
Ayın her günü için her öğretmenin bir durumu vardır. Hücreye tıkladıkça durum şu sırayla değişir:

> **Ç Çalıştı → R Raporlu → İ İzinli → G Görevli → T Tatil → Ç …**

- Ders günü olmayan günler (hafta sonu) otomatik **T** sayılır.
- **Resmî tatiller** hazır gelir: 1 Ocak, 23 Nisan, 1 Mayıs, 19 Mayıs, 15 Temmuz, 30 Ağustos, 29 Ekim ve 2026–2027 yıllarının Ramazan/Kurban Bayramı günleri. Arife günleri hazır işaretli değildir; tatil bilgilerini kendi takviminizle karşılaştırıp kontrol edin.
- Gün başlığına tıklayarak o günü tüm öğretmenler için **tatil yapabilir** (ya da hazır gelen tatili kaldırabilirsiniz).

### 9.2 Günlük vekil çizelgesi
Bir öğretmeni **R**, **İ** ya da **G** olarak işaretlediğinizde, o günkü dersleri vekil bekler.

1. **Günlük Vekil Çizelgesi** kartında, devamsızlık olan günlerden birini seçin.
2. Gelmeyen öğretmenin o günkü **her ders saati** ayrı satırda listelenir: saat, sınıf, ders, gelmeyen öğretmen.
3. **Vekil** sütunundaki listeden öğretmeni seçin. Listede yalnızca uygun öğretmenler çıkar:
   - O gün **Çalıştı** durumunda olanlar,
   - O saatte kendi dersi olmayanlar,
   - Aynı saatte başka bir yere vekil atanmamış olanlar,
   - Boş günü o güne denk gelmeyenler.
4. Liste, **en uygun** öğretmenden başlayacak şekilde sıralıdır. Seçeneğin yanındaki etiketler nedenini söyler:
   - **nöbetçi:** O gün nöbeti olan öğretmen (öncelikli),
   - **sınıfa giriyor:** O sınıfa zaten ders veren öğretmen,
   - **N vekillik:** Bu ay şimdiye kadar yaptığı vekillik sayısı (az olan önde).
5. **Günü otomatik doldur** ile boş kalan tüm satırlar tek tıkla bu sıralamaya göre doldurulur. İsterseniz sonradan tek tek değiştirirsiniz.
6. **Yazdır** imza sütunlu günlük vekil çizelgesini; **Excel** aynısını Excel dosyası olarak verir.

Verilen vekil saatleri öğretmenin puantajında **Vekil Girdiği** saatine otomatik yansır.

### 9.3 Devamsızlık ve vekil kayıtları
Bu kart, ay içindeki devamsızlıkları öğretmen, tarih, durum ve o günkü ders sayısıyla listeler. Ders saati bazında değil, gün bazında hızlı **vekil saati kaydı** girmek için de kullanılabilir (günlük vekil çizelgesiyle birlikte toplanır).

### 9.4 Aylık puantaj özeti
Her öğretmen için tablo şunları gösterir:

| Sütun | Anlamı |
|---|---|
| **Çalışılan Gün** | Durumu Çalıştı olan gün sayısı |
| **Rapor/İzin/Görev** | R, İ ve G olarak işaretlenen gün sayısı |
| **Planlanan Ders** | Öğretmenin, ders günü olan tüm günlerdeki programlı ders saati (ortak ders aynı saatte bir kez sayılır) |
| **Fiili Ders** | Gerçekten girdiği ders saati: çalıştığı günlerin ders saati + verdiği vekil saati |
| **Vekil Girdiği** | Ay içinde başka öğretmenlerin yerine girdiği saat |
| **Nöbet** | Çalıştığı günlerde haftalık nöbet düzenine göre tuttuğu nöbet sayısı |

Özeti **Excel/CSV İndir** düğmesiyle indirebilir ya da yazdırabilirsiniz.

### 9.5 Ayı kilitleme
Ay tamamlandığında **Ayı Kilitle** düğmesine basın.

- Kilitlenen ayın rakamları, kilitlendiği andaki **ders programı ve nöbet çizelgesine** göre saklanır. Sonradan programı değiştirseniz bile o ayın puantajı değişmez.
- Kilitliyken o ay için durum değiştirme, tatil işaretleme ve vekil atama **kapalıdır**.
- **Kilidi aç** düğmesi ayı tekrar güncel programa göre hesaplar (onay istenir).

> Programda dönem içinde değişiklik yaptıysanız, geçmiş ayların puantajını **o ay bitince** kilitlemeyi unutmayın.

---

## 10. Denetim sekmesi

Dört bölümden oluşur:

1. **Çözüm Öncesi Kapasite Kontrolü:** Çözücü çalışmadan önce kesin engelleri yakalar. Örneğin: bir öğretmenin haftalık yükü açık saatlerine sığmıyor, bir sınıfın saat sayısı haftalık kapasiteden fazla, bir derslik gereğinden çok kullanılıyor.
2. **Program denetimi:** Mevcut programdaki tüm kural ihlallerini (çakışma, yasak saat, kapalı saat, günlük sınır, boşluk sınırı, saat aralığı dışı, fazla yerleşen ders vb.) listeler. Boşsa "Çakışma veya kural dışı yerleşim yok." yazar.
3. **Tercih Raporu:** "Kaçınılır (~)" saatinde ders verilen öğretmenleri gün ve saatle listeler.
4. **Yerleşmeyen dersler:** Yerleşemeyen derslerin nedenlerini gösterir.

Programı elle düzenledikten sonra çıktıyı vermeden önce bu sekmeyi kontrol etmek iyi bir alışkanlıktır.

---

## 11. Yedek sekmesi

### 11.1 Okul ve görünüm
Okul adı burada girilir; yazdırılan tüm çıktıların başlığında görünür. Uygulamayı yüklemek için **Program Olarak Kaydet / Yükle** düğmesi bulunur (tarayıcı destekliyorsa; desteklemiyorsa **Kurulum Adımlarını Göster** yazar).

### 11.2 JSON yedeği
- **JSON İndir:** Tüm veriyi (öğretmen, sınıf, ders, program, nöbet, puantaj, kilitler) tek dosyaya yazar.
- **JSON Yükle:** Daha önce indirilen yedeği geri yükler. **Mevcut verinin yerine geçer**; yüklemeden önce güncel durumun yedeğini almanız önerilir.

Başka cihaza ya da bilgisayara geçerken bu dosyayı kullanın.

### 11.3 Adlandırılmış yedekler
**Adlandırılmış Yedekler** bölümünde bir ad yazıp **Yedekle**'ye basarak tarayıcıda isimli yedek kaydedebilirsiniz (ör. "Program v1", "Eylül öncesi"). İstediğiniz zaman **Geri Yükle** ile açabilir ya da silebilirsiniz. Bu yedekler de aynı cihazın tarayıcısında saklanır; cihaz değişikliği için JSON dosyası alın.

### 11.4 Excel / CSV içe aktarma
1. Türü seçin: Öğretmen, Sınıf, Derslik veya Ders Yükü.
2. Dosyayı seçin (`.xlsx`, `.xls` veya `.csv`).

Dosyanın **ilk satırı başlıktır**, veri ikinci satırdan başlar. Sütun sırası şöyle olmalıdır:

| Tür | Sütunlar (soldan sağa) |
|---|---|
| Öğretmenler | Ad Soyad |
| Sınıflar | Sınıf adı |
| Derslikler | Derslik adı |
| Ders yükü | Sınıf · Ders · Öğretmenler · Saat · Blok · Derslik · Grup · Eş Etiket |

Notlar:

- **Öğretmenler** sütununda birden fazla öğretmen `;` ya da `/` ile ayrılır (CSV'de hücreyi tırnak içine alın veya `/` kullanın).
- Dosyada bulunmayan öğretmen, sınıf veya derslik adları **otomatik oluşturulur**; ayrıca eklemeniz gerekmez.
- CSV için `;`, `,` ve sekme ayırıcıları otomatik algılanır. Excel'in Türkçe CSV kodlaması (Windows-1254) da okunur.
- `.xlsx` / `.xls` dosyalarını okumak için kütüphane **ilk kullanımda internetten** yüklenir. İnternet yoksa dosyayı CSV olarak kaydedip yükleyin.
- İçe aktarma, mevcut kayıtlara ekler; mevcutları silmez. Aynı dosyayı iki kez yüklerseniz ders satırları çoğalır.

### 11.5 Excel çıktıları
| Düğme | İçerik |
|---|---|
| **Sınıf / Öğretmen / Derslik Çarşafı** | Genel çarşaf sayfası + her kayıt için ayrı sayfa |
| **e-Okul Şube Listesi** | Tüm şubeler ve her şube için ayrı sayfada: gün, ders saati, ders, öğretmen, grup |
| **Nöbet Çizelgesi** | Nöbet yeri × gün tablosu |

Günlük vekil çizelgesi ve puantaj özeti, kendi sekmelerindeki Excel düğmesiyle indirilir. Excel kütüphanesi yüklenemezse dosya CSV olarak iner.

### 11.6 Toplu yazdırma / PDF
Tüm sınıf, öğretmen ya da derslik programlarını **her biri ayrı sayfada** olacak şekilde tek seferde yazdırır. Tarayıcının yazdır penceresinde hedef olarak **PDF olarak kaydet**'i seçerek PDF alabilirsiniz.

---

## 12. Yazdırma ve PDF

- Yazdırma, tarayıcının yazdır penceresini açar. **PDF** için hedefi "PDF olarak kaydet" seçin.
- Çarşaf ve puantaj gibi geniş tablolar için **yatay (landscape)** yönü seçin ve gerekirse ölçeği "Sığdır" yapın.
- Üst gezinme çubuğu ve düğmeler yazdırılmaz; çıktı yalnızca ilgili tablo ve okul başlığını içerir.
- Yazdır penceresinde "Üstbilgi ve altbilgi"yi kapatırsanız sayfa temiz görünür.

---

## 13. Telefonda kullanım

- Sekmeler ekranın **altındadır**; üstte yalnızca simge ve geri al/ileri al düğmeleri kalır.
- **Veri** sekmesindeki geniş tablolar (öğretmen, ders, devamsızlık, puantaj özeti) telefonda **kart** biçiminde görünür; her kart bir kayıttır, alan adı solda, değer sağdadır.
- Çarşaf, program ve puantaj tabloları **yatay kaydırılır**; ilk sütun (ad / saat) sabit kalır.
- Hücreye dokunduğunuzda açılan pencereler **alttan açılan panel** olarak görünür; panelin dışına dokunarak kapatırsınız.
- Giriş alanları 16 px olduğundan iPhone'da yazarken sayfa yakınlaşmaz.
- Uygulamayı ana ekrana ekleyerek tam ekran, tarayıcı çubuğu olmadan kullanabilirsiniz.
- Büyük listeleri (yüzlerce ders) bilgisayarda girip JSON yedeğiyle telefona taşımak daha rahattır.

---

## 14. Sık karşılaşılan durumlar ve çözümleri

**Tüm dersler yerleşmedi, ne yapmalıyım?**
Denetim sekmesinde "Yerleşmeyen dersler" nedenini okuyun. En sık çözümler: öğretmenin boş gününü açmak veya ✕ saatlerini azaltmak, günlük/boşluk sınırını gevşetmek, yasak saati kaldırmak, bloğu küçültmek, ek derslik eklemek. Ardından **Otomatik Çöz**'ü tekrar çalıştırın; her çalıştırma farklı bir yol dener.

**Elle yerleştirdiğim dersler çözümde kayboldu.**
Elle yerleştirdiklerinizi 🔒 ile **kilitleyin**; kilitliler çözücü tarafından korunur.

**Bir öğretmenin çok fazla boş saati var.**
"İki ders arası boşluk" alanına üst sınır yazın (ör. 2). Sınır, çözücü ve elle yerleştirme için kesindir.

**Sınıf aynı saatte iki ders görüyor gibi görünüyor.**
Derslerin Grup alanını kontrol edin. Farklı gruplar aynı saatte olabilir. Grubu boş ders tüm sınıfı kapsar.

**Ortak derste çakışma uyarısı çıkıyor.**
Derslerin ikisinde de **Ortak** kutusu işaretli ve **Eş Etiket** aynı mı kontrol edin; sınıflar farklı olmalıdır.

**Excel dosyası yüklenmiyor.**
İnternet bağlantınızı kontrol edin (kütüphane ilk kullanımda indirilir) ya da dosyayı CSV olarak kaydedip öyle yükleyin.

**Türkçe karakterler bozuk geliyor.**
CSV dosyasını UTF-8 veya Windows-1254 (Excel varsayılanı) ile kaydedin; ikisi de otomatik tanınır. Olmazsa `.xlsx` olarak yükleyin.

**Veriler kayboldu.**
Tarayıcı verileri temizlenmiş ya da farklı bir tarayıcı/cihaz kullanılıyor olabilir. Yedeğiniz varsa **Yedek → JSON Yükle** ile geri yükleyin. Kayıtlar yalnızca bu tarayıcıda saklanır.

**Uygulama güncellenmedi, eski hâli görünüyor.**
Sayfayı yenileyin. Yüklü uygulamada bir kez tamamen kapatıp açın. Gerekirse uygulamayı kaldırıp yeniden yükleyin.

**Yazdırınca tablo sayfaya sığmıyor.**
Yönü yatay yapın, ölçeği küçültün ya da çarşaf ekranındaki **A−** ile tabloyu küçültün.

**"Ay kilitli" uyarısı çıkıyor.**
O ay Puantaj'da kilitlenmiş. Değişiklik gerekiyorsa **Kilidi aç**'a basın; iş bitince tekrar kilitleyin.

---

## 15. İpuçları

- **Önce yedek, sonra deneme.** Büyük değişiklik yapmadan önce JSON yedeği alın.
- **Önce kesin kuralları girin**, çözdürün; sonra ♥ ve ~ tercihleriyle ince ayar yapın.
- **Zor dersleri önce kilitleyin.** Laboratuvar, spor salonu gibi kısıtlı derslikleri kullanan dersleri elle yerleştirip kilitledikten sonra kalanı çözdürün.
- **Blokları gerçekçi tutun.** Her derse blok vermek çözümü zorlaştırır; yalnızca gerçekten gereken derslerde kullanın.
- **Kısa ad** alanını doldurun; çarşafta ders kutuları daha okunaklı olur.
- **Ders saatlerini tanımlayın.** Veli ve öğretmenlere verilen çıktılarda saat bilgisi faydalı olur.
- **Her ay sonunda puantajı kilitleyin ve JSON yedeği alın.**
- **Çarşafta A−/A+** ile ekranınıza uygun boyutu seçin.

---

## 16. Sınırlamalar

- Tek okul/kurum verisi tutulur.
- En çok 7 gün ve günde 14 ders saati tanımlanabilir.
- Nöbette zaman dilimi (sabah/öğlen) yoktur.
- Veriler cihaza özgüdür; cihazlar arası otomatik senkron yoktur.
- Ek ders ücreti hesaplanmaz.
- e-Okul'a doğrudan aktarım yoktur; şube listesi Excel olarak alınır.
- Çözücü sezgiseldir; her kural kümesi için çözüm garantisi vermez. Çok sıkı (boş saati neredeyse hiç olmayan) programlarda elle düzenleme gerekebilir.
- Hazır resmî tatil listesi sabit günleri ve yalnızca 2026–2027 dini bayramlarını içerir.
- Excel (`.xlsx`) okuma/yazma kütüphanesi ilk kullanımda internetten yüklenir.
