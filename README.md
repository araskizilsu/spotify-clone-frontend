# 🎵 Spotify Benzeri Müzik Çalar

Modern ve kullanıcı dostu bir müzik çalar uygulaması. Spotify'ın tasarım dilini takip eden, React ve Tailwind CSS ile geliştirilmiş bir frontend projesi.

## ✨ Özellikler

- 🎵 **Şarkı Yönetimi**: Tüm şarkıları görüntüleme ve arama
- ❤️ **Beğenilen Şarkılar**: Favori şarkılarınızı kaydetme
- 📝 **Çalma Listeleri**: Özel çalma listeleri oluşturma ve yönetme
- 🎨 **Modern Tasarım**: Spotify benzeri koyu tema
- 📱 **Responsive**: Tüm cihazlarda mükemmel görünüm
- ⚡ **Hızlı**: Optimize edilmiş performans

## 🚀 Kurulum

1. Projeyi klonlayın:
```bash
git clone <repository-url>
cd frontend
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm start
```

4. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## 🛠️ Teknolojiler

- **React 19** - Modern React hooks ve functional components
- **React Router** - Sayfa yönlendirmesi
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Modern ikonlar
- **Framer Motion** - Animasyonlar
- **Headless UI** - Erişilebilir UI bileşenleri

## 📁 Proje Yapısı

```
src/
├── components/          # Yeniden kullanılabilir bileşenler
│   ├── Layout.jsx      # Ana layout bileşeni
│   ├── SongCard.jsx    # Şarkı kartı
│   ├── ArtistCard.jsx  # Sanatçı kartı
│   ├── PlaylistCard.jsx # Çalma listesi kartı
│   └── Modal.jsx       # Modal bileşeni
├── context/            # React Context
│   └── MusicContext.jsx # Müzik state yönetimi
├── pages/              # Sayfa bileşenleri
│   ├── Home.jsx        # Ana sayfa
│   ├── Songs.jsx       # Şarkılar sayfası
│   ├── LikedSongs.jsx  # Beğenilen şarkılar
│   ├── Playlists.jsx   # Çalma listeleri
│   └── PlaylistDetail.jsx # Çalma listesi detayı
├── api.js              # API fonksiyonları
└── App.jsx             # Ana uygulama bileşeni
```

## 🎨 Tasarım Özellikleri

- **Spotify Renk Paleti**: Gerçek Spotify renkleri kullanılmıştır
- **Koyu Tema**: Göz yormayan koyu tema
- **Hover Efektleri**: İnteraktif hover animasyonları
- **Responsive Grid**: Tüm ekran boyutları için optimize edilmiş
- **Modern İkonlar**: Lucide React ikonları
- **Smooth Animations**: Framer Motion ile akıcı animasyonlar

## 🔧 Geliştirme

### Yeni Özellik Ekleme

1. İlgili bileşeni `src/components/` klasörüne ekleyin
2. Sayfa bileşenini `src/pages/` klasörüne ekleyin
3. Route'u `src/App.jsx` dosyasında tanımlayın
4. Context'e gerekli state'leri ekleyin

### Stil Değişiklikleri

- Tailwind CSS sınıfları kullanın
- Spotify renk paletini koruyun
- Responsive tasarım prensiplerini uygulayın

## 📝 API Entegrasyonu

Şu anda mock veriler kullanılmaktadır. Gerçek bir backend ile entegrasyon için:

1. `src/api.js` dosyasındaki mock fonksiyonları gerçek API çağrılarıyla değiştirin
2. Environment variables kullanarak API URL'lerini yapılandırın
3. Error handling ekleyin

## 🚀 Production Build

```bash
npm run build
```

Build dosyaları `build/` klasöründe oluşturulacaktır.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🙏 Teşekkürler

- Spotify tasarım dilinden ilham alınmıştır
- Tailwind CSS ekibine teşekkürler
- React ekibine teşekkürler
