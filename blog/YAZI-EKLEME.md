# Yeni yazı nasıl eklenir?

Bilgisayar ya da telefondan, sadece tarayıcıyla. Hiçbir program kurman gerekmiyor.

## 1. Fotoğrafları yükle (varsa)

1. GitHub'da blogun sayfasını aç, **`resimler`** klasörüne gir.
2. Sağ üstte **Add file → Upload files**'a bas.
3. Fotoğrafları sürükleyip bırak.
4. En altta **Commit changes**'e bas.

**Dosya adları:** küçük harf, Türkçe karakter ve boşluk kullanma, kelimeler arasına tire koy.
Örnek: `sahilde-yuruyus.jpg` olur, `Sahilde Yürüyüş.JPG` olmaz.

> **Konum bilgisi hakkında:** Telefonla çekilen fotoğraflar, nerede çekildiklerini
> içinde saklar. Site bu bilgiyi yayına çıkmadan önce otomatik olarak siliyor.
> Ama fotoğrafın aslı GitHub'da da durduğu için en temizi baştan göndermemek:
> - **iPhone:** Fotoğrafı seç → Paylaş → üstteki **Seçenekler** → **Konum**'u kapat.
> - **Android:** Galeri ayarlarında "Paylaşırken konumu kaldır" seçeneğini aç.
> - Ayrıca fotoğrafın içinde ev, sokak tabelası, plaka ya da yüz olmamasına dikkat et.

## 2. Yazıyı oluştur

1. **`_posts`** klasörüne gir.
2. **Add file → Create new file**'a bas.
3. Dosya adını şöyle yaz: **`YIL-AY-GÜN-yazinin-adi.md`**
   Örnek: `2027-01-20-kis-gunesi.md`
   (Tarih yazının sitede görünecek tarihi olur. Yazının adresi de buradaki addan oluşur.)
4. Aşağıdaki kalıbı kopyalayıp yapıştır, kendi yazınla doldur:

```
---
baslik: "Kış Güneşi"
ozet: "Ana sayfada görünecek bir iki cümlelik giriş."
kapak: /resimler/kis-gunesi.jpg
kapak_aciklama: "Kapak fotoğrafının altındaki küçük yazı."
---

Yazının ilk paragrafı. Paragraflar arasında bir satır boş bırak.

İkinci paragraf...
```

5. En altta **Commit changes**'e bas. **2–3 dakika sonra** yazı sitede.

Üstteki iki `---` satırı arasındaki bilgiler yazının künyesi. Bunlardan:
- `baslik` zorunlu.
- `ozet`, `kapak` ve `kapak_aciklama` isteğe bağlı. Kullanmayacaksan satırı tamamen sil.

## Yazının içinde biçimlendirme

| Böyle yazarsan | Böyle görünür |
|---|---|
| `*eğik yazı*` | *eğik yazı* |
| `**kalın yazı**` | **kalın yazı** |
| `## Ara başlık` | büyük bir ara başlık |
| `> Alıntı cümlesi` | solda çizgili, eğik bir alıntı |
| `---` (tek başına bir satırda) | süslü bir bölüm ayracı (⁂) |
| `[bağlantı yazısı](https://...)` | tıklanabilir bağlantı |

**Yazının arasına fotoğraf koymak için** fotoğrafı ayrı bir satıra yaz:

```
![Fotoğrafı tarif eden kısa cümle](/resimler/fotograf-adi.jpg "Fotoğrafın altında görünecek yazı")
```

- Köşeli parantezdeki tarif görme engelli okuyucular için. Ekranda görünmez.
- Tırnak içindeki kısım fotoğrafın altına yazılır. İstemezsen tırnaklı kısmı sil.

## Yazıyı düzeltmek ya da kaldırmak

- **Düzeltmek:** `_posts` içinde yazıya tıkla → sağ üstteki kalem simgesi → değiştir → **Commit changes**.
- **Kaldırmak:** yazıyı aç → sağ üstteki **…** menüsü → **Delete file**.
- **Taslak:** Yayınlamak istemediğin bir yazıyı `_posts` yerine `_drafts` klasörüne koy. Orada durdukça sitede görünmez.

## Bir şey ters giderse

Repo sayfasındaki **Actions** sekmesine bak. Kırmızı çarpı varsa yazının künyesinde bir yazım hatası olabilir. Genelde `---` satırlarından biri eksiktir ya da başlıkta tırnak kapanmamıştır.
Sarı bir uyarı görürsen, yüklediğin bir fotoğrafta konum bilgisi bulunmuş demektir. O fotoğrafı konumu kapatarak yeniden yükle.
