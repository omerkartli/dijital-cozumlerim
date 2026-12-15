# Proje Notları

Bu dosya, projeye bir süre ara verdikten (veya yeni bir bilgisayara geçtikten)
sonra hatırlanması gereken şeyleri tutar. Koddan ya da git geçmişinden kolayca
çıkarılamayan bilgiler burada.

## Genel yapı

- **Bu repo**: statik sayfalar, build adımı yok — düz HTML/CSS/JS.
  GitHub Pages'e deploy oluyor. `kisisel-sayfam` reposundan 23 Eylül 2026'da
  ayrıldı; kişisel sayfa orada kaldı ve ürün sayfaları için oradan
  yönlendirme bırakıldı.
- **Backend** (`kisisel-sayfam-backend`, ayrı ve private repo): FastAPI.
  Etkinlik başına fotoğraf yükleme + moderasyonlu galeri için var — davetliler
  bir linkten fotoğraf yüklüyor, fotoğraflar onaylanmadan herkese görünmüyor.
  Altyapı/hesap detayları o reponun `NOTES.md` dosyasında.

### Canlı adresler

| Ne | Adres |
|---|---|
| Vitrin | https://omerkartli.github.io/dijital-cozumlerim/ |
| Admin paneli | https://omerkartli.github.io/dijital-cozumlerim/admin.html |
| Kişisel sayfa (ayrı repo) | https://omerkartli.github.io/kisisel-sayfam/ |
| Etkinlik galerisi | `.../etkinlik.html?slug=SLUG` |
| API | https://web-production-7a710.up.railway.app |

## Tekrar düşmemek gereken tuzaklar

Bunların hepsi gerçek hata olarak yaşandı ve düzeltildi — kod gözden
geçirilerek değil, tarayıcıda test edilirken bulundular.

### 1. GitHub Pages'te cache yönetimi yok → `?v=N` şart

Pages için cache-control ayarı yapılamıyor. **Bir JS dosyasını her
değiştirdiğinde, onu çağıran `<script src="...?v=N">` etiketindeki `N`'i
artır.** Yoksa özellikle mobil tarayıcılar eski JS'i servis etmeye devam eder.

Bir kere şuna mal oldu: telefon, `API_BASE_URL` güncellenip deploy edildikten
uzun süre sonra bile `localhost:8000`'e POST atmaya devam etti.

### 2. `[hidden]` özniteliği, `display` veren bir class'a karşı kaybeder

Hem `hidden` özniteliği hem de `display` belirleyen bir class taşıyan eleman
(ör. `.upload-form { display: flex }`) **gizlenmez** — yazar CSS'i, tarayıcının
varsayılan `[hidden] { display: none }` kuralını yener.

Genel çözüm `style.css` içinde duruyor, silme:

```css
[hidden] { display: none !important; }
```

## Çalışma şekli

- `main` korumalı (admin dahil doğrudan push kapalı). Her değişiklik feature
  branch + PR ile gidiyor, CI yeşillenmeden merge yok.
- Frontend PR'ı merge edildikten sonra **GitHub Pages deploy workflow'unun da
  başarılı olduğunu kontrol et** — merge tek başına "canlıya çıktı" demek değil.
- Gerçek testler tarayıcıda (masaüstü + telefon) yapılıyor.

## Etkinlik galerisi akışı

Davetli QR'dan `etkinlik.html?slug=...` adresine gelir, fotoğraf yükler
(galeriden seçer ya da telefonda kamerayla çeker), isterse **"sadece etkinlik
sahipleri görsün"** işaretler. Onaylanan fotoğraflar galeride üç görünümde
gezilir: **ızgara** (varsayılan), **ağaç**, **küre**. Varsayılan ızgara:
ağaç ve küre telefonda küçük kalıyor.

Bilmesi gerekenler:

- Galeri **60'lık sayfalar** halinde yükleniyor; toplam sayı `X-Total-Count`
  başlığından geliyor. Ağaç ilk 32, küre ilk 60 fotoğrafı gösteriyor
  (bilinçli sınır: 500 parçalı dönen küre telefonda ağırlaşır), ızgara hepsini.
- Parçalarda backend'in ürettiği **küçük kopya** kullanılıyor, büyütme
  katmanı orijinali açıyor.
- Küre **WebGL değil CSS 3B**. Fotoğraflar R2'den farklı origin'den geldiği
  için WebGL dokusu bucket'ta CORS politikası ister; CSS tarafında böyle bir
  kısıt yok.
- `capture` niteliği **mevcut dosya girişine eklenmemeli**: iOS'ta galeriyi
  tamamen kapatıyor. Kamera için ayrı bir giriş var.
- Yükleme **çoklu seçim** destekliyor; dosyalar tek tek ve sırayla
  gönderiliyor. Sınıra takılınca kalanlar iptal ediliyor ve kullanıcıya kaçının
  gittiği söyleniyor.
- Yükleme **KVKK onayına bağlı**: kutu işaretlenmeden istek atılmıyor,
  sunucu da rızasız isteği 400 ile reddediyor. Rıza sunucuda zaman damgası ve
  metin sürümüyle saklanıyor; metin değişirse diyalogdaki `data-surum`
  güncellenmeli.
  Aydınlatma metni `etkinlik.html` içinde gömülü, yurt dışına aktarımı
  (Cloudflare R2 + Railway) açıkça söylüyor.
- Ağaçta fotoğraf boyu, dal uçlarının arasındaki mesafeden hesaplanıyor.
  Sabit boy verilirse ya üst üste biniyor ya da ağaç boş duruyor.

## Misafir defteri

Galerinin altında davetliler adıyla not bırakıyor. Notlar fotoğraflarla
**aynı moderasyondan** geçiyor: gönderilen not `pending` düşüyor, panelden
onaylanınca listede görünüyor.

- Not formunun **kendi KVKK onay kutusu** var ama **aynı diyaloğu** açıyor;
  rıza sürümünün tek kaynağı yine `#kvkkKutu`'nun `data-surum`'u. Metni
  değiştirirsen sürümü güncelle — metin artık fotoğrafları da notları da
  kapsıyor, ikisini ayrı ayrı yazma.
- Onay verilmeden "Notu Gönder" kapalı; sunucu da rızasız isteği 400'le
  reddediyor.
- Liste **20'şerlik sayfalar**, en yeni üstte; toplam `X-Total-Count`'tan.
- Not metni `textContent` ile basılıyor (HTML olarak değil) ve
  `white-space: pre-wrap` ile satır sonları korunuyor.

## Davetiye sayfaları

`davetiye.html` **vitrindeki demo**: isimler, aileler ve mekân kurgusaldır,
`urunler.html`'den bağlantı verilir. Gerçek bir çiftin davetiyesi bu dosyaya
yazılmaz.

Gerçek davetiye **kendi dosyasını alır** (`nida-yunus.html` gibi): hiçbir
sayfadan bağlantı verilmez, `<meta name="robots" content="noindex, nofollow">`
taşır ve altbarında "Dijital Çözümlerim ile hazırlandı" künyesi bulunur.
Gerçek kişilerin adı, tarihi ve adresi vitrine düşmesin diye.

Geri sayım tarihi `#invite` üzerindeki `data-tarih` özniteliğinden okunur;
iki sayfa da aynı `davetiye.js`'i paylaşır.

## Çiçekçi sayfaları

Davetiyedeki ayrımın aynısı: `cicekci.html` **vitrindeki demo**, dükkân adı,
telefon ve adres kurgusal; sipariş formu mesajı göndermez, sadece ekranda
gösterir. Görselleri `cicekci/` altında ve içlerinde gerçek dükkânın tabelası
ya da logosu görünen fotoğraf yok.

`dunya-flowers/` gerçek müşteri sayfası: vitrinden bağlantı verilmez,
`noindex, nofollow` taşır, sipariş formu mesajı dükkânın gerçek WhatsApp
hattına (0533 422 29 94) açar. Ürün adları ve fiyatları (1.000–1.500 ₺)
şimdilik tarafımızdan konuldu; dükkânla teyit edilince `PRODUCTS` listesinden
güncellenir.

## Örnek kafe (`ornek-kafe/`)

Vitrindeki kafe sitesi ve QR menü demosu. `omerkartli/lotus-atelier` gerçek müşteri
sitesinin kopyası; fotoğraflar ve menü aynen duruyor ama marka adı, adres, telefon,
Instagram, Google bağlantıları ve gerçek yorumlar kurgusalla değiştirildi. Rezervasyon
formu hiçbir numaraya mesaj göndermez (`WA_NUMBER` boş), sayfalar `noindex`.
Gerçek sitedeki menü ya da fiyat değişirse bu kopya kendiliğinden güncellenmez.

## Blog (`blog/`)

Ayrı bir alan adına taşınacak kişisel blog; **Jekyll** sitesi, bu repodaki tek
derlenen kısım. Taşınana kadar `.../dijital-cozumlerim/blog/` adresinde
yayınlanıyor: `deploy.yml` onu `_config.onizleme.yml` ile derleyip kaynağın
yerine koyuyor, fotoğrafların EXIF bilgisini siliyor. Önizleme sürümü
`noindex` taşır ki bu adres arama motorlarına düşmesin. CI'daki HTML
doğrulaması `blog/`'u atlıyor (ham Liquid şablonları geçerli HTML değil).

Domain'e taşınırken: klasörü yeni reponun köküne koy, `_config.yml`'deki
`url`'i düzelt, `blog/.github/workflows/yayinla.yml` orada kendi başına
çalışır. Buradaki derleme adımları ve `_config.onizleme.yml` silinir.

## Yapılmayanlar / sıradakiler

- Etkinlik sahibine e-posta/bildirim yok; onay bekleyen fotoğrafı görmek için
  panele bakmak gerekiyor.
- Yükleme sınırı cihaz jetonuna bağlı (kişi başı 30/saat) — jeton silinebilir,
  yani nezaket sınırı. Gerçek kontrol isteniyorsa kişiye özel davet linki
  gerekir.
- Galeride fotoğrafı yükleyenin adı gösterilmiyor; ad yalnızca panelde
  görünüyor.
