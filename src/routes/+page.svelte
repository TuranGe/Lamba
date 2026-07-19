<script>
	import PendantLamp from '$lib/components/PendantLamp.svelte';
	import LightVeil from '$lib/components/LightVeil.svelte';
	import { lampTarget } from '$lib/use-lamp-target.js';

	const services = [
		{
			title: 'Adaptif Masa Lambası',
			text: 'Her masaya takılan akıllı lamba; ekran parlaklığınızı, saati ve odaklanma düzeninizi okuyarak ışığı kendiliğinden ayarlar.'
		},
		{
			title: 'Fener OS',
			text: 'Aydınlatmayı kat planınıza göre yöneten yazılım katmanı. Ekip çalışma saatlerine göre sahneler oluşturur.'
		},
		{
			title: 'Kurulum & Entegrasyon',
			text: 'Mevcut elektrik altyapınıza uygun, kablosuz kurulum. Ortalama bir iş günü içinde devreye alınır.'
		},
		{
			title: 'Bakım & Destek',
			text: '7/24 uzaktan izleme, otomatik güncellemeler ve gerektiğinde yerinde teknik destek.'
		}
	];

	const team = [
		{ name: 'Elif Kaya', role: 'Kurucu Ortak & CEO', bio: 'Aydınlatma donanımından önce endüstriyel tasarım geçmişi.' },
		{ name: 'Barış Demir', role: 'Kurucu Ortak & CTO', bio: 'Gömülü sistemler ve sensör füzyonu üzerine on yıllık deneyim.' },
		{ name: 'Selin Öztürk', role: 'Ürün Tasarımı', bio: 'Işığı arayüz malzemesi olarak ele alan bir tasarımcı.' },
		{ name: 'Kerem Yıldız', role: 'Donanım Mühendisliği', bio: 'Fener\u2019in motor ve sensör tasarımından sorumlu.' }
	];

	const testimonials = [
		{
			quote: 'Fener\u2019i ofise taktığımız ilk hafta, akşam saatlerinde ekran başında kalanların sayısı belirgin biçimde azaldı.',
			name: 'Ayşe Vural',
			role: 'Operasyon Direktörü, Mercek Yazılım'
		},
		{
			quote: 'Kurulumun bu kadar hızlı olacağını beklemiyorduk. Tek bir iş gününde seksen masa devredeydi.',
			name: 'Onur Aksoy',
			role: 'Tesis Yöneticisi, Kıyı Lojistik'
		},
		{
			quote: 'Ekip artık ışığı değil, işini düşünüyor. Küçük ama hissedilir bir fark.',
			name: 'Deniz Ergin',
			role: 'İK Direktörü, Portakal Medya'
		}
	];

	let name = $state('');
	let email = $state('');
	let message = $state('');
	let submitted = $state(false);

	function handleSubmit(event) {
		event.preventDefault();
		// Bu form şimdilik yalnızca arayüz amaçlıdır; bir e-posta servisine
		// veya API uç noktasına bağlanmadıkça mesaj hiçbir yere iletilmez.
		submitted = true;
	}
</script>

<svelte:head>
	<title>Fener — çalışma alanları için uyarlanabilir aydınlatma</title>
	<meta
		name="description"
		content="Fener, ofisler ve stüdyolar için ışığı otomatik olarak dikkatin yönüne çeviren uyarlanabilir bir aydınlatma sistemidir."
	/>
</svelte:head>

<PendantLamp />

<div class="page">
	<section id="hero" class="hero">
		<div class="container hero-inner">
			<div class="content">
				<p class="eyebrow">Uyarlanabilir Aydınlatma Sistemi</p>
				<h1>
					Odağı bulan
					<span class="gradient">ışık burada.</span>
				</h1>
				<p class="lede">
					Fener, masanızın ritmini okur; dikkatinizin nereye kaydığını fark eder ve ışığı
					sessizce o yöne çevirir. Kurulum yok, alışma süreci yok — sadece doğru anda doğru
					yerde duran bir ışık.
				</p>

				<div class="actions">
					<a class="btn-primary" href="#iletisim" use:lampTarget>Demo talep et</a>
					<a class="btn-ghost" href="#hizmetler" use:lampTarget>
						Hizmetleri gör
						<span aria-hidden="true">↗</span>
					</a>
				</div>
			</div>

			<div class="stats">
				<div class="stat" use:lampTarget>
					<strong>%31</strong>
					<span>daha az göz yorgunluğu</span>
				</div>
				<div class="stat" use:lampTarget>
					<strong>4.2s</strong>
					<span>kesintisiz odaklanma / gün</span>
				</div>
				<div class="stat" use:lampTarget>
					<strong>12K+</strong>
					<span>bağlı masa</span>
				</div>
			</div>
		</div>
	</section>

	<section id="hizmetler" class="section services">
		<div class="container">
			<p class="eyebrow">Hizmetler</p>
			<h2>Işığı bir hizmet olarak düşünün.</h2>
			<div class="grid services-grid">
				{#each services as service}
					<article class="card" use:lampTarget>
						<h3>{service.title}</h3>
						<p>{service.text}</p>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<section id="ekip" class="section team">
		<div class="container">
			<p class="eyebrow">Ekip</p>
			<h2>Işığı tasarlayan küçük bir ekip.</h2>
			<div class="grid team-grid">
				{#each team as member}
					<article class="card team-card" use:lampTarget>
						<span class="avatar" aria-hidden="true">
							{member.name
								.split(' ')
								.map((part) => part[0])
								.join('')}
						</span>
						<h3>{member.name}</h3>
						<p class="role">{member.role}</p>
						<p>{member.bio}</p>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<section id="referanslar" class="section testimonials">
		<div class="container">
			<p class="eyebrow">Referanslar</p>
			<h2>Bunu bizden değil, onlardan dinleyin.</h2>
			<div class="grid testimonials-grid">
				{#each testimonials as item}
					<figure class="card quote-card" use:lampTarget>
						<blockquote>"{item.quote}"</blockquote>
						<figcaption>
							<strong>{item.name}</strong>
							<span>{item.role}</span>
						</figcaption>
					</figure>
				{/each}
			</div>
		</div>
	</section>

	<section id="iletisim" class="section contact">
		<div class="container contact-grid">
			<div class="contact-copy">
				<p class="eyebrow">İletişim</p>
				<h2>Ofisinizi görelim.</h2>
				<p class="lede">
					Ekibinizin çalışma düzenine göre bir kurulum planı çıkaralım. Genellikle bir gün
					içinde dönüş yapıyoruz.
				</p>
				<ul class="contact-details">
					<li><span>E-posta</span> merhaba@fener.co</li>
					<li><span>Telefon</span> +90 212 000 00 00</li>
					<li><span>Ofis</span> Karaköy, İstanbul</li>
				</ul>
			</div>

			<form class="contact-form" onsubmit={handleSubmit} use:lampTarget>
				{#if submitted}
					<p class="form-success">
						Teşekkürler, {name || 'mesajınız'} bize ulaştı. En kısa sürede dönüş yapacağız.
					</p>
				{:else}
					<label>
						Ad Soyad
						<input type="text" bind:value={name} required placeholder="Adınız Soyadınız" />
					</label>
					<label>
						E-posta
						<input type="email" bind:value={email} required placeholder="siz@sirket.com" />
					</label>
					<label>
						Mesaj
						<textarea bind:value={message} rows="4" required placeholder="Ofisiniz hakkında birkaç satır"
						></textarea>
					</label>
					<button class="btn-primary" type="submit">Mesajı gönder</button>
				{/if}
			</form>
		</div>
	</section>

	<footer class="footer">
		<div class="container footer-inner">
			<span class="brand">Fener</span>
			<p>Çalışma alanları için uyarlanabilir aydınlatma.</p>
			<p class="copyright">© 2026 Fener. Tüm hakları saklıdır.</p>
		</div>
	</footer>
</div>

<LightVeil />

<style>
	.page {
		position: relative;
		z-index: 10;
		background:
			radial-gradient(ellipse 60% 45% at 50% 0%, rgba(255, 150, 90, 0.05), transparent 60%),
			var(--bg);
	}

	.container {
		max-width: 1120px;
		margin: 0 auto;
		padding-inline: clamp(1.5rem, 6vw, 5rem);
	}

	/* --- hero --- */
	.hero {
		display: flex;
		flex-direction: column;
		justify-content: center;
		min-height: calc(100vh);
	}

	.hero-inner {
		display: flex;
		flex-direction: column;
		padding-block: 2rem 3rem;
	}

	.content {
		max-width: 640px;
		padding-top: 1rem;
	}

	.eyebrow {
		font-family: var(--font-body);
		font-weight: 600;
		font-size: 0.72rem;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--text-faint);
		margin: 0 0 1.1rem;
	}

	h1 {
		font-family: var(--font-display);
		font-weight: 700;
		font-size: clamp(2.5rem, 5.4vw, 4.6rem);
		line-height: 0.98;
		letter-spacing: -0.02em;
		margin: 0 0 1.4rem;
		color: var(--text);
	}

	.gradient {
		background: linear-gradient(100deg, var(--accent-1) 10%, var(--accent-2) 55%, var(--accent-3) 95%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.lede {
		font-size: 1.05rem;
		line-height: 1.6;
		color: var(--text-dim);
		max-width: 46ch;
		margin: 0 0 2.2rem;
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.btn-primary,
	.btn-ghost {
		border-radius: 999px;
		padding: 0.95rem 1.7rem;
		font-family: var(--font-body);
		font-weight: 600;
		font-size: 0.95rem;
		cursor: pointer;
		border: none;
		text-decoration: none;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.btn-primary {
		background: linear-gradient(135deg, var(--accent-1), var(--accent-3));
		color: #180d07;
		box-shadow: 0 12px 28px -10px rgba(255, 122, 69, 0.55);
	}

	.btn-ghost {
		background: rgba(244, 239, 228, 0.05);
		border: 1px solid var(--hairline);
		color: var(--text);
	}

	.stats {
		display: flex;
		gap: clamp(1.6rem, 5vw, 3.6rem);
		flex-wrap: wrap;
		margin-top: 2.5rem;
		padding-top: 2.5rem;
		border-top: 1px solid var(--hairline);
	}

	.stat {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.stat strong {
		font-family: var(--font-display);
		font-size: 1.7rem;
		font-weight: 600;
		color: var(--accent-2);
	}

	.stat span {
		font-size: 0.82rem;
		color: var(--text-faint);
	}

	/* --- shared section styles --- */
	.section {
		padding: 6rem 0;
		border-top: 1px solid var(--hairline);
	}

	.section h2 {
		font-family: var(--font-display);
		font-weight: 600;
		font-size: clamp(1.7rem, 3.4vw, 2.5rem);
		letter-spacing: -0.01em;
		margin: 0 0 2.6rem;
		max-width: 24ch;
	}

	.grid {
		display: grid;
		gap: 1.25rem;
	}

	.services-grid {
		grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
	}

	.team-grid {
		grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
	}

	.testimonials-grid {
		grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
	}

	.card {
		background: rgba(244, 239, 228, 0.03);
		border: 1px solid var(--hairline);
		border-radius: 18px;
		padding: 1.7rem;
		transition: border-color 0.2s ease, background 0.2s ease;
	}

	.card:hover,
	.card:focus-within {
		border-color: rgba(255, 179, 84, 0.4);
		background: rgba(244, 239, 228, 0.05);
	}

	.card h3 {
		font-family: var(--font-display);
		font-size: 1.05rem;
		font-weight: 600;
		margin: 0 0 0.6rem;
	}

	.card p {
		font-size: 0.92rem;
		line-height: 1.55;
		color: var(--text-dim);
		margin: 0;
	}

	/* --- team --- */
	.team-card {
		text-align: left;
	}

	.avatar {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background: linear-gradient(135deg, var(--accent-1), var(--accent-3));
		color: #180d07;
		font-family: var(--font-display);
		font-weight: 600;
		font-size: 0.9rem;
		margin-bottom: 1rem;
	}

	.role {
		color: var(--accent-2) !important;
		font-size: 0.82rem !important;
		margin: 0 0 0.6rem !important;
	}

	/* --- testimonials --- */
	.quote-card {
		display: flex;
		flex-direction: column;
		gap: 1.2rem;
		margin: 0;
	}

	.quote-card blockquote {
		margin: 0;
		font-family: var(--font-display);
		font-size: 1.05rem;
		font-weight: 500;
		line-height: 1.45;
		color: var(--text);
	}

	.quote-card figcaption {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		font-size: 0.85rem;
	}

	.quote-card figcaption span {
		color: var(--text-faint);
	}

	/* --- contact --- */
	.contact-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(2rem, 6vw, 5rem);
		align-items: start;
	}

	.contact-details {
		list-style: none;
		margin: 2rem 0 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 0.9rem;
	}

	.contact-details li {
		display: flex;
		gap: 0.8rem;
		font-size: 0.95rem;
		color: var(--text-dim);
	}

	.contact-details span {
		width: 5.5rem;
		flex-shrink: 0;
		color: var(--text-faint);
		font-size: 0.78rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		padding-top: 0.15rem;
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 1.1rem;
		background: rgba(244, 239, 228, 0.03);
		border: 1px solid var(--hairline);
		border-radius: 20px;
		padding: 1.8rem;
	}

	.contact-form label {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		font-size: 0.82rem;
		color: var(--text-faint);
	}

	.contact-form input,
	.contact-form textarea {
		font: inherit;
		background: rgba(244, 239, 228, 0.05);
		border: 1px solid var(--hairline);
		border-radius: 10px;
		padding: 0.7rem 0.9rem;
		color: var(--text);
		resize: vertical;
	}

	.contact-form input:focus,
	.contact-form textarea:focus {
		border-color: var(--accent-2);
	}

	.contact-form button {
		align-self: flex-start;
		margin-top: 0.3rem;
	}

	.form-success {
		font-size: 0.98rem;
		line-height: 1.6;
		color: var(--text);
		margin: 0;
	}

	/* --- footer --- */
	.footer {
		border-top: 1px solid var(--hairline);
		padding: 2.5rem 0 3rem;
	}

	.footer-inner {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.6rem 1.5rem;
	}

	.footer-inner p {
		color: var(--text-faint);
		font-size: 0.85rem;
		margin: 0;
	}

	.copyright {
		margin-left: auto !important;
	}

	@media (max-width: 720px) {
		.contact-grid {
			grid-template-columns: 1fr;
		}

		.copyright {
			margin-left: 0 !important;
			width: 100%;
		}
	}
</style>