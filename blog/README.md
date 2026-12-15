# Kenar Notları

Kişisel deneme ve fotoğraf blogu. Jekyll ile yazılmış, GitHub Pages'te yayınlanıyor.

- Yeni yazı eklemek için: **[YAZI-EKLEME.md](YAZI-EKLEME.md)**
- Blogun adı, mahlas, monogram ve slogan: `_config.yml`
- Renkler ve yazı tipleri: `assets/css/site.css` (en üstteki `:root` bölümü)

## Gizlilik

- Takip ve analitik kodu yok, yorum bölümü yok. Fontlar sitenin içinde, dışarıya istek gitmiyor.
- `.github/workflows/yayinla.yml` her yayında fotoğrafları küçültüyor ve içlerindeki
  EXIF bilgilerini (konum, tarih, cihaz) siliyor. Repoya konum bilgili fotoğraf yüklenirse uyarı veriyor.
- Hiçbir dosyada gerçek ad geçmiyor. Bu yüzden repo, mahlasla açılmış bir hesapta
  ve **"Keep my email address private"** ayarı açıkken tutulmalı.

## Yeni hesaba taşıma (bir kerelik)

1. Mahlasla yeni bir GitHub hesabı aç. Settings → Emails → **Keep my email address private** seçeneğini işaretle.
2. `mahlas.github.io` adında **public** bir repo oluştur (mahlas = hesabın kullanıcı adı).
3. Bu klasörün içeriğini (`.github` dahil) reponun köküne yükle.
4. `_config.yml` içinde `url` satırını yeni adrese göre düzelt.
5. Repo → Settings → Pages → Source: **GitHub Actions**.

## Bilgisayarda önizleme (isteğe bağlı)

```
bundle install
bundle exec jekyll serve
```
