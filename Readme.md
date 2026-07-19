# Fener

Çalışma alanları için uyarlanabilir aydınlatma konseptini anlatan, etkileşimli bir tanıtım/şirket sitesi. SvelteKit 5 ve düz JavaScript ile yazıldı.

Sayfanın tepesinde sarkan bir lamba var. Boştayken hafifçe sağa sola sallanıyor; fareyle (veya klavye odağıyla) bir butona, karta ya da bağlantıya gelindiğinde lamba o yöne kilitleniyor ve ışığını oraya çeviriyor. Sayfanın geri kalanı, lambanın o an baktığı yönün dışında kaldığı için bulanıklaşıyor — yani gerçekten "dikkatin nereye kaydığını okuyan" bir ışık deneyimi.

## Öne çıkan özellikler

- **Fizik tabanlı lamba** — `requestAnimationFrame` ile çalışan basit bir sarkaç/yay simülasyonu: boşta sinüs dalgasıyla sallanma, hedefe kilitlenince üstel yumuşatmayla (`ease`) dönme.
- **Odağı takip eden ışık** — Lambanın açısına göre dinamik olarak hesaplanan bir `conic-gradient` maskesi, arka planı bulanıklaştıran (`backdrop-filter: blur`) bir katmana uygulanıyor. Işığın baktığı koni şeffaf kaldığı için o bölge net, geri kalanı bulanık görünüyor.
- **Klavye erişilebilirliği** — Lamba yalnızca fare hover'ında değil, `focus`/`blur` olaylarında da tetikleniyor; Tab ile gezinen kullanıcılar için de çalışıyor.
- **Azaltılmış hareket desteği** — `prefers-reduced-motion: reduce` açık olan kullanıcılarda sallanma animasyonu ve yumuşak geçişler devre dışı kalıyor, lamba doğrudan hedefe atlıyor.
- **Tek sayfalık şirket sitesi** — Hero, Hizmetler, Ekip, Referanslar ve İletişim bölümleriyle tam bir tanıtım sitesi iskeleti.

## Teknoloji yığını

- [SvelteKit 5](https://kit.svelte.dev/) (runes API — `$state`, `$derived`)
- [Vite 6](https://vitejs.dev/)
- [`@sveltejs/adapter-static`](https://kit.svelte.dev/docs/adapter-static) — statik dosya çıktısı, herhangi bir statik barındırma servisinde (GitHub Pages, Netlify, Vercel, vb.) yayınlanabilir
- [Fontsource](https://fontsource.org/) üzerinden self-hosted `Bricolage Grotesque` ve `Inter` fontları
- Düz JavaScript — TypeScript yok

## Kurulum

```bash
git clone <bu-repo>
cd fener
npm install
npm run dev
```

Varsayılan olarak `http://localhost:5173` adresinde açılır.

```bash
npm run build    # build/ klasörüne statik çıktı üretir
npm run preview  # üretilen build'i yerelde önizler
npm run check    # svelte-check ile tip/şablon kontrolü
```

Node.js 18 veya üzeri gerekir.

## Proje yapısı

```
src/
├── app.html                     # SvelteKit HTML kabuğu
├── app.css                      # Renk paleti, tipografi, global stiller
├── routes/
│   ├── +layout.svelte           # Kök layout, global CSS'i içe aktarır
│   └── +page.svelte             # Nav + Hero + Hizmetler + Ekip + Referanslar + İletişim
└── lib/
    ├── lamp-state.svelte.js     # Lambanın runes tabanlı fizik/durum motoru
    ├── use-lamp-target.js       # `use:lampTarget` — hover/focus'ta lambayı hedefe kilitleyen action
    └── components/
        ├── PendantLamp.svelte   # Kordon + gövde + ampul; sabit bir tavan noktası etrafında döner
        └── LightVeil.svelte     # Bulanıklık maskesi + sıcak parıltı katmanı
```

## Nasıl çalışır

- **`lamp-state.svelte.js`** paylaşılan bir `lamp` nesnesi export eder. `angle` alanı her karede ya boşta sinüs dalgasıyla, ya da bir hedefe kilitliyken üstel yumuşatmayla güncellenir. `bulbX` / `bulbY` getter'ları, bu açıya göre ampulün gerçek ekran konumunu hesaplar.
- **`use-lamp-target.js`**, herhangi bir elemente `use:lampTarget` olarak eklenir. `mouseenter`/`focus` anında elementin merkez noktasını hesaplayıp `lamp.lockOnto(x, y)` çağırır; `mouseleave`/`blur` anında `lamp.release()` ile boşta sallanmaya geri döner.
- **`LightVeil.svelte`**, lambanın açısına ve ampul konumuna göre bir `conic-gradient` maskesi üretir. Bu maske, sayfayı bulanıklaştıran bir katmana uygulanır — ışığın baktığı açısal aralık şeffaf kaldığı için o bölge net kalır. Ayrıca aynı konuma, `screen` blend modlu sıcak bir parıltı katmanı ekler.
- **`PendantLamp.svelte`**, kordon + gövde + ampulü tek bir `transform-origin: top center` etrafında döndürerek gerçek bir sarkaç gibi davranmasını sağlar.

## Özelleştirme

Sallanma hızı/genliği, kilitlenme sertliği ve maksimum dönüş açısı `lamp-state.svelte.js` dosyasının en üstündeki sabitlerle ayarlanabilir:

```js
const IDLE_SPEED = 0.55;  // boşta sallanma hızı
const IDLE_SWING = 9;     // boşta sallanma genliği (derece)
const LOCK_EASE = 7;      // hedefe kilitlenme sertliği
const IDLE_EASE = 2.4;    // boşta salınıma dönüş sertliği
const MAX_ANGLE = 36;     // lambanın fiziksel olarak dönebileceği maksimum açı
```

Işık konisinin genişliği ve yumuşaklığı `LightVeil.svelte` dosyasının başında:

```js
const HALF_WIDTH = 24; // net kalan koninin açısal genişliği (derece)
const FEATHER = 42;    // koninin etrafındaki yumuşak geçiş genişliği (derece)
```

## Bilinen sınırlamalar

- **İletişim formu yalnızca arayüzseldir.** `+page.svelte` içindeki form, gönderildiğinde yerel bir "teşekkürler" durumu gösterir ama herhangi bir e-posta servisine veya API'ye bağlı değildir. Gerçek bir gönderim için bir uç nokta (ör. Resend, Formspree, kendi API rotanız) eklenmesi gerekir.
- **Ekip ve referans içerikleri kurgusaldır**, gerçek kişi/şirketleri temsil etmez — yayınlamadan önce gerçek bilgilerle değiştirilmeli.
- Lamba, ekranın çok kenarındaki (özellikle geniş ekranlarda nav çubuğu gibi kendi yüksekliğine yakın) hedeflere `MAX_ANGLE` sınırı yüzünden tam olarak kilitlenemeyebilir; bu, sarkan bir lambanın fiziksel olarak makul dönüş sınırını korumak için kasıtlıdır.