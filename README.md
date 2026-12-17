# Computer Vision Research Group — IZTECH

İzmir Yüksek Teknoloji Enstitüsü Bilgisayarlı Görü Araştırma Grubu web sitesi. Site Jekyll ile üretilir ve GitHub Pages üzerinde yayımlanır.

## İçerik düzenleme

İçerikler eskiden kullanılan **aynı `.md` dosyalarındadır**. Günlük güncellemeler için `_layouts`, `_includes` veya JSON dosyalarıyla çalışmak gerekmez.

| Düzenlenecek içerik | Dosya | Alan |
| --- | --- | --- |
| Ana sayfa tanıtım metni | `index.md` | İkinci `---` çizgisinin altındaki Markdown metni |
| Haberler | `index.md` | `news` |
| Araştırma alanları ve kaynak bağlantıları | `index.md` | `research_areas`, `resources` |
| Ana sayfada gösterilen projeler | `index.md` | `featured_projects` |
| Mevcut üyeler ve biyografileri | `active.md` | `people` |
| Mezunlar | `alumni.md` | `alumni` |
| Projeler | `research.md` | `projects` |
| Yayınlar | `publications.md` | `publications` |
| Veri setleri ve indirme bağlantıları | `datasets.md` | `datasets` |
| İletişim ve adres | `contact.md` | Sayfa metni; genel e-posta adresi `_config.yml` içindeki `email` alanındadır |

Listeler dosyanın başındaki iki `---` çizgisi arasında, Jekyll’in desteklediği YAML biçimindedir. Bir kaydı güncellemek için ilgili alanı düzenleyin; yeni kayıt eklemek için mevcut bir bloğu kopyalayın. Girintilerde boşluk kullanın. `:` içeren başlıkları çift tırnak içine alın.

Her sayfada ikinci `---` çizgisinin altına normal Markdown metni de eklenebilir; bu metin sayfada gösterilir.

### Yayın ekleme

`publications.md` içindeki `publications` listesine bir kayıt ekleyin:

```yaml
  - title: "Yayın başlığı"
    authors: "Yazarlar"
    venue: "Dergi veya konferans bilgisi"
    year: 2027
    type: Journal
    url: https://example.org/paper
    links: []
```

`type` için mevcut değerler: `Journal`, `Conference`, `Book chapter`, `National conference`, `Thesis`. Henüz bağlantısı olmayan çalışmalar için `url: ''` kullanın. Yıl seçenekleri ve yayın sayısı listeden otomatik üretilir.

Ana sayfada da gösterilecek yayına `featured: true` ekleyin. İsteğe bağlı `featured_order: 1` alanı ana sayfadaki sırasını belirler. Başlık, yazarlar ve bağlantılar tek kaynaktan alınır; ana sayfada tekrar yazılmaz.

### Üye ve proje güncelleme

`active.md` içindeki ilk kişi grup yürütücüsüdür; ana sayfadaki fotoğraf ve iletişim bilgileri de bu kayıttan alınır. `bio: >-` altında girintili yazılan biyografiler Markdown bağlantıları içerebilir.

`research.md` içindeki her projenin `id` değeri benzersiz olmalıdır. Ana sayfa, `index.md` içindeki `featured_projects` listesinde bu kimliklere başvurur; proje başlığı veya görseli değiştiğinde ana sayfa da güncellenir. Mevcut filtre değerleri: `generative`, `localization`, `robotics`, `understanding`.

## Yerel çalıştırma

Ruby ve Bundler kuruluysa:

```sh
bundle install
bundle exec jekyll serve
```

`http://localhost:4000` adresini açın. `_config.yml` değiştirildiğinde Jekyll’i yeniden başlatın.

## Tasarım dosyaları

Görünüm `assets/css/main.scss`, menü ve filtreler `assets/js/nav.js`, sayfa şablonları `_layouts/` içindedir. İçerik değişiklikleri için bu dosyaları düzenlemek gerekmez. Mevcut CVRG logosu, lacivert–turuncu tasarım ve sayfa adresleri korunur.
