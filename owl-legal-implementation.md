# OWL Intelligence — Global Legal Pages Implementation Specification

Version: 1.0 | Draft date: 7 December 2026

## 1. Implementation instructions (developer handoff)

Implement three public, bilingual legal pages for OWL INTELLIGENCE YAZILIM VE ARAŞTIRMA HİZMETLERİ ANONİM ŞİRKETİ (Türkiye), not the UK limited company. Contact: info@owlintelligence.co.uk.

### Routes and internationalization

| Page | Canonical Meta URL | Turkish | English |
|---|---|---|---|
| Privacy | https://owlintelligence.co.uk/privacy-policy | /tr/privacy-policy | /en/privacy-policy |
| Terms | https://owlintelligence.co.uk/terms-of-service | /tr/terms-of-service | /en/terms-of-service |
| Deletion | https://owlintelligence.co.uk/data-deletion | /tr/data-deletion | /en/data-deletion |

- Inspect existing framework, routing, CMS and design system before modifying code. Reuse existing components; do not introduce a new framework. For Next.js use the existing router convention and server-rendered or static pages.
- Unprefixed routes must return HTTP 200 with English content by default and visible TR/EN links; do not require cookies, authentication, JavaScript or geographic redirects. Preserve deep links. Localized pages must have correct HTML lang, self-canonical (English duplicate may canonicalize to unprefixed URL), reciprocal hreflang en/tr and x-default pointing to the unprefixed URL. Keep canonical/hreflang consistent with the chosen duplicate strategy.
- Add footer links on all public pages and relevant login/registration screens. Add links to sitemap; allow crawling. HTTPS only; use the site's actual canonical host and redirect alternate hosts consistently.
- Use accessible semantic HTML, one H1, ordered headings, keyboard navigation, visible focus, responsive layout, readable line length, and mailto links. No tracking or consent wall on legal pages. Nonessential trackers must respect applicable consent rules.
- Store legal copy in versioned locale files or CMS entries with effective date and revision history. Do not silently change legal text or translate at runtime. Record acceptance of terms where required (version, timestamp, account); do not treat acceptance of terms or reading privacy notice as blanket consent.
- For WhatsApp: record opt-in source, timestamp, scope and withdrawal; enforce suppression across campaigns; use approved templates where required; do not confuse research consent, recording consent and messaging opt-in. Provide project-specific notices before collection. Never expose tokens, App Secret or personal data in public pages.
- Deletion workflow: route requests to authorized privacy staff; verify identity proportionately, log request and deadline, identify controller/processor role, locate data across databases, object storage, call recordings, transcripts, messaging logs, AI vendors and backups; delete or restrict where legally appropriate, propagate to processors, document exceptions and notify requester. Keep minimal suppression records where lawful. Do not promise immediate deletion from immutable backups; define expiry and prevent restoration into active processing. If Facebook Login is used and a deletion callback is configured, implement Meta's current signed-request verification and confirmation-code/status URL requirements separately; this public instructions page is not a callback.
- Before release: verify actual legal entity/address, hosting regions, subprocessors, AI training settings, retention schedule by category, international transfer safeguards, lawful bases by purpose, KVKK application channels and any required EU/UK representatives or DPO. Add jurisdiction-specific notices (including US state rights where applicable) only after applicability assessment. These drafts are not certification of worldwide compliance. Verify current Meta requirements and applicable law with counsel. Do not publish unverified operational promises. Set actual effective date on publication.
- Acceptance tests: all six localized routes and three public URLs return 200 without login; language links work; footer links and email correct; mobile/desktop and accessibility checked; no secrets in source; deletion request tested end-to-end; opt-out tested; legal review signed off. Submit the three canonical URLs in Meta App Dashboard only after deployment.

## 2. Privacy Policy — Türkçe

# Gizlilik Politikası

Son güncelleme: 7 Aralık 2026 (taslak)

### Veri sorumlusu ve kapsam
OWL INTELLIGENCE YAZILIM VE ARAŞTIRMA HİZMETLERİ ANONİM ŞİRKETİ (OWL Intelligence), Türkiye, internet siteleri, yazılımları, araştırma platformları, OWL Santral, telefon ve WhatsApp entegrasyonları ile yapay zekâ destekli analiz hizmetleri kapsamında kişisel verileri işler. İletişim: info@owlintelligence.co.uk. Kendi amaç ve yöntemlerini belirlediği işlemlerde veri sorumlusu, müşterileri adına yürüttüğü işlemlerde ise koşullara göre veri işleyen olarak hareket eder.

### Veriler ve kaynakları
Hizmete göre ad, soyad, telefon, e-posta, kurum, hesap ve yetki bilgileri, araştırma yanıtları, katılım onamı, iletişim tercihleri, randevu ve teşvik bilgileri, mesajlar ve teslim/okunma durumları, ses kayıtları, transkripsiyonlar, IP, cihaz, tarayıcı ve işlem kayıtları işlenebilir. Veriler kişilerden, yetkili müşterilerden, entegrasyonlardan ve sistem kullanımından elde edilir. Özel nitelikli veriler yalnızca geçerli yasal şartlar ve uygun güvenceler kapsamında işlenir.

### Amaçlar ve hukuki dayanaklar
Veriler hesap ve hizmet yönetimi, araştırma davetleri, onam, randevu, görüşme, veri toplama, transkripsiyon, analiz, teşvik ve hediye kodu iletimi, destek, güvenlik ve hukuki yükümlülükler için işlenebilir. İşleme faaliyetine göre sözleşmenin kurulması/ifası, hukuki yükümlülük, hakkın tesisi veya korunması, temel haklara zarar vermeyen meşru menfaat veya gerekli olduğunda açık rıza esas alınır. Araştırmaya özel aydınlatma metinleri ilgili amaç ve dayanakları açıklar.

### Meta, WhatsApp, telefon ve yapay zekâ
WhatsApp Business Platform üzerinden araştırma ve hizmet iletişimi yapılabilir. İletişim tercihleri ve çıkma talepleri dikkate alınır. Görüşmeler kaydedilecekse önceden bilgilendirme yapılır ve gerekli onam alınır. Ses ve metinler araştırma, kalite kontrol ve analiz amaçlarıyla işlenebilir. Yapay zekâ transkripsiyon, sınıflandırma, modelleme ve raporlamada kullanılabilir; veri minimizasyonu ve uygun güvenlik tedbirleri gözetilir. Yalnızca otomatik işlemeye dayalı önemli kararlar için uygulanabilir yasal güvenceler sağlanır. Meta ve WhatsApp'ın kendi politikaları da uygulanabilir: https://www.facebook.com/privacy/policy/ ve https://www.whatsapp.com/legal/privacy-policy.

### Alıcılar ve uluslararası aktarım
Veriler gerektiği ölçüde yetkili araştırma müşterileri, bulut/barındırma, veri tabanı, telekomünikasyon, Meta, yapay zekâ, transkripsiyon, bildirim ve güvenlik sağlayıcıları ile yetkili kamu makamlarına aktarılabilir. OWL Intelligence kişisel verileri satmaz. Türkiye dışına aktarımlar KVKK ve uygulanabilir GDPR hükümlerindeki geçerli aktarım mekanizmaları ve güvenceler kapsamında gerçekleştirilir.

### Saklama, güvenlik ve çerezler
Veriler amaç için gerekli süre ve yasal saklama yükümlülükleri boyunca tutulur; sonrasında silinir, yok edilir veya anonimleştirilir. Erişim kontrolü, yetkilendirme, şifreleme ve güvenlik kayıtları gibi uygun teknik ve idari tedbirler uygulanır. Zorunlu çerezler oturum ve güvenlik için kullanılabilir; zorunlu olmayan çerezlerde gerekli onay alınır.

### Haklar ve başvuru
KVKK ve uygulanabilir GDPR kapsamında işlenip işlenmediğini öğrenme, erişim, amaç ve alıcıları öğrenme, düzeltme, silme/yok etme, üçüncü taraflara bildirim, uygulanabilir olduğunda kısıtlama, taşınabilirlik, itiraz, rızayı geri çekme, otomatik analiz sonucuna itiraz, zararların giderilmesini isteme ve yetkili otoriteye başvurma hakları bulunur. Rızanın geri çekilmesi önceki hukuka uygun işlemleri etkilemez. Başvurular info@owlintelligence.co.uk adresine iletilebilir; yasal başvuru usulleri saklıdır. Silme: https://owlintelligence.co.uk/data-deletion.

### Güncellemeler
Politika hizmet ve mevzuat değişikliklerine göre güncellenebilir. Güncel sürüm internet sitesinde yayımlanır.

## 3. Privacy Policy — English

# Privacy Policy

Last updated: 7 December 2026 (draft)

### Controller and scope
OWL INTELLIGENCE YAZILIM VE ARAŞTIRMA HİZMETLERİ ANONİM ŞİRKETİ (OWL Intelligence), Türkiye, processes personal data in connection with its websites, software, research platforms, OWL Santral, telephone and WhatsApp integrations and AI-assisted analytics. Contact: info@owlintelligence.co.uk. We act as controller when determining purposes and means, and as processor where processing on behalf of customers under applicable arrangements.

### Data and sources
Depending on the service, we may process names, telephone numbers, emails, organizational information, accounts and permissions, research responses, consent, communication preferences, appointments and incentives, messages and delivery/read status, recordings, transcripts, IP addresses, device/browser information and activity logs. Data may come from individuals, authorized customers, integrations and system usage. Special category data is processed only where lawful conditions and safeguards apply.

### Purposes and legal bases
We may process data for account and service administration, research invitations, consent, scheduling, interviews, collection, transcription, analytics, incentive and gift code delivery, support, security and legal obligations. Depending on the activity, the basis may be contract, legal obligation, legal claims, legitimate interests balanced against individual rights, or consent where required. Project-specific notices explain the relevant purposes and bases.

### Meta, WhatsApp, telephone and AI
We may use WhatsApp Business Platform for research and service communications. We respect communication preferences and opt-out requests. Individuals are informed before recording calls and necessary consent is obtained. Audio and transcripts may be used for research, quality assurance and analysis. AI may support transcription, classification, modeling and reporting, subject to data minimization and appropriate safeguards. Applicable protections for solely automated significant decisions are provided. Meta and WhatsApp policies may also apply: https://www.facebook.com/privacy/policy/ and https://www.whatsapp.com/legal/privacy-policy.

### Recipients and international transfers
Data may be shared as necessary with authorized research customers, cloud and hosting, database, telecommunications, Meta, AI, transcription, notification and security providers, and competent authorities. OWL Intelligence does not sell personal data. Transfers outside Türkiye are subject to applicable Turkish Personal Data Protection Law No. 6698 (KVKK) and GDPR transfer mechanisms and safeguards where applicable.

### Retention, security and cookies
Data is retained for as long as necessary for its purpose and applicable legal obligations, then deleted, destroyed or anonymized. Appropriate technical and organizational measures may include access controls, authorization, encryption and security logging. Essential cookies may support sessions and security; consent for nonessential cookies is obtained where required.

### Individual rights
Under KVKK and applicable GDPR, individuals may have rights to confirmation, access, information about purposes and recipients, correction, deletion, notification to recipients, restriction, portability, objection, withdrawal of consent, challenge to adverse automated outcomes, compensation and complaints to competent authorities. Withdrawal does not affect prior lawful processing. Contact info@owlintelligence.co.uk; statutory application procedures remain available. Deletion instructions: https://owlintelligence.co.uk/data-deletion.

### Updates
This policy may be updated to reflect changes in services or legislation. The current version is published on our website.

## 4. Data Deletion Instructions — Türkçe

# Kişisel Verilerin Silinmesi

Son güncelleme: 7 Aralık 2026 (taslak)

OWL Intelligence uygulamaları, OWL Santral, araştırma platformları ve Meta/WhatsApp entegrasyonları kapsamında işlenen kişisel verilerinizin silinmesini talep edebilirsiniz.

### Başvuru
info@owlintelligence.co.uk adresine “Kişisel Veri Silme Talebi” konulu e-posta gönderin. Adınızı, ilgili telefon veya e-posta adresini, biliniyorsa uygulama/araştırma adını ve silme talebinin kapsamını belirtin. Şifre veya gereksiz kimlik belgesi göndermeyin. Gerektiğinde ölçülü kimlik doğrulaması yapılır.

### Kapsam ve değerlendirme
Hesap, profil, iletişim bilgileri, mesajlar, araştırma yanıtları, ses kayıtları, transkripsiyonlar ve Meta entegrasyonlarından elde edilen veriler talep kapsamında değerlendirilebilir. KVKK başvuruları en geç 30 gün, GDPR başvuruları kural olarak bir ay içinde yanıtlanır; yasal uzatmalar bildirilir. Veri işleyen olarak hareket ettiğimiz durumlarda ilgili veri sorumlusuna destek olur ve talebi uygun şekilde yönlendiririz.

### İstisnalar ve sonuç
Hukuki saklama yükümlülükleri veya hakların korunması nedeniyle bazı veriler tutulabilir. Gerekçeler ve işlem sonucu bildirilir. Yedeklerdeki veriler saklama ve güvenlik prosedürleri kapsamında erişime kapatılır ve uygun zamanda silinir. Kontrolümüz dışındaki üçüncü taraf sistemleri için ilgili sağlayıcıya başvurmanız gerekebilir.

### İletişimden çıkma
WhatsApp mesajına yanıt vererek iletişimden çıkmayı talep edebilirsiniz. Bu, tüm kişisel verilerin silinmesinden farklıdır.

Veri sorumlusu: OWL INTELLIGENCE YAZILIM VE ARAŞTIRMA HİZMETLERİ ANONİM ŞİRKETİ. İletişim: info@owlintelligence.co.uk. Gizlilik politikası: https://owlintelligence.co.uk/privacy-policy.

## 5. Data Deletion Instructions — English

# User Data Deletion Instructions

Last updated: 7 December 2026 (draft)

You may request deletion of personal data processed through OWL Intelligence applications, OWL Santral, research platforms and Meta/WhatsApp integrations.

### Submit a request
Email info@owlintelligence.co.uk with the subject “Personal Data Deletion Request”. Include your name, associated phone number or email, the application or research project if known, and the scope of your request. Do not send passwords or unnecessary identity documents. Proportionate identity verification may be required.

### Scope and processing
Requests may cover account and profile information, contact details, messages, research responses, recordings, transcripts and data obtained through Meta integrations. KVKK requests are concluded within 30 days; GDPR requests are generally answered within one month, with notice of lawful extensions. Where we act as processor, we assist the relevant controller and appropriately forward the request.

### Exceptions and outcome
Some data may be retained to meet legal obligations or protect legal claims. We communicate the outcome and reasons for any refusal. Backup data is restricted and deleted according to applicable retention and security procedures. For third-party systems outside our control, you may need to contact the relevant provider.

### Opting out
You may reply to a WhatsApp message to request an opt-out. Opting out is distinct from deletion of all personal data.

Controller: OWL INTELLIGENCE YAZILIM VE ARAŞTIRMA HİZMETLERİ ANONİM ŞİRKETİ. Contact: info@owlintelligence.co.uk. Privacy Policy: https://owlintelligence.co.uk/privacy-policy.

## 6. Terms of Service — Türkçe

# Kullanım Koşulları

Son güncelleme: 7 Aralık 2026 (taslak)

### Taraflar ve hizmetler
Bu koşullar OWL INTELLIGENCE YAZILIM VE ARAŞTIRMA HİZMETLERİ ANONİM ŞİRKETİ (OWL Intelligence) tarafından sunulan internet siteleri, araştırma yazılımları, veri analitiği, yapay zekâ, OWL Santral, VoIP, WhatsApp ve karar destek hizmetlerinin kullanımını düzenler. Kullanıcılar usulüne uygun sunulan ve kabul edilen koşullara tabidir. Ücret, erişim ve hizmet kapsamı ayrı sözleşmelerde düzenlenebilir.

### Hesaplar ve kabul edilebilir kullanım
Kullanıcılar hesap bilgilerinin doğruluğundan ve erişim bilgilerinin güvenliğinden sorumludur; güvenlik ihlallerini gecikmeden bildirir. Hukuka aykırı veri işleme, izinsiz iletişim, spam, dolandırıcılık, yanıltıcı içerik, yetkisiz erişim, zararlı yazılım, hizmetin işleyişini bozma, fikrî mülkiyet ve Meta/WhatsApp kurallarının ihlali yasaktır.

### Araştırma ve veri koruma
Araştırmaya katılım gönüllülük esasına dayanır; geçerli yasal yükümlülükler saklıdır. Kullanıcılar kendi sorumluluk alanlarında gerekli bilgilendirme, mesajlaşma izinleri ve kayıt onamlarını sağlar. Kurumsal müşteriler sisteme aktardıkları verilerin hukuka uygun elde edilmesini ve işlenmesini sağlar. Gizlilik: https://owlintelligence.co.uk/privacy-policy. Silme: https://owlintelligence.co.uk/data-deletion.

### Üçüncü taraflar ve yapay zekâ
Hizmetler Meta, telekomünikasyon, bulut ve yapay zekâ sağlayıcılarıyla entegre olabilir; ilgili üçüncü taraf koşulları da uygulanabilir. Yapay zekâ çıktıları, transkripsiyon ve analizler hata içerebilir; önemli kararlar öncesinde doğrulanmalıdır. Üçüncü taraf kesintilerine ilişkin sorumluluk, şirketin kendi kusuru ve emredici hukuk saklı kalmak üzere ilgili sözleşmeye göre belirlenir.

### Fikrî mülkiyet
Yazılım, marka, tasarım, algoritma ve sistem mimarileri aksi yazılı kararlaştırılmadıkça OWL Intelligence veya ilgili hak sahiplerine aittir. Müşteri verileri üzerindeki haklar ilgili sözleşme ve mevzuata tabidir.

### Süreklilik, sorumluluk ve sona erme
Güvenli ve sürekli hizmet için makul çaba gösterilir. Bakım, güvenlik veya altyapı kesintileri erişimi sınırlayabilir. Hukuka aykırı kullanım, güvenlik riski veya sözleşme ihlali halinde erişim hukuka ve sözleşmeye uygun biçimde askıya alınabilir veya sona erdirilebilir. Sorumluluk uygulanabilir hukuk ve sözleşmeye göre belirlenir; emredici sorumluluklar ve vazgeçilemez tüketici hakları saklıdır.

### Değişiklikler ve hukuk
Önemli değişiklikler yasal ve sözleşmesel gerekliliklere uygun olarak bildirilir. Türkiye Cumhuriyeti hukuku uygulanır; diğer ülkelerdeki vazgeçilemez tüketici hakları saklıdır. Uyuşmazlıklar uygulanabilir mevzuatın belirlediği yetkili mercilerde görülür.

İletişim: info@owlintelligence.co.uk | https://owlintelligence.co.uk

## 7. Terms of Service — English

# Terms of Service

Last updated: 7 December 2026 (draft)

### Parties and services
These Terms govern websites, research software, analytics, AI, OWL Santral, VoIP, WhatsApp and decision support services provided by OWL INTELLIGENCE YAZILIM VE ARAŞTIRMA HİZMETLERİ ANONİM ŞİRKETİ (OWL Intelligence). Users are subject to terms duly presented and accepted. Pricing, access and service scope may be governed by separate agreements.

### Accounts and acceptable use
Users are responsible for accurate account information and secure credentials and must promptly report security breaches. Unlawful data processing, unauthorized communications, spam, fraud, misleading content, unauthorized access, malware, interference with services, intellectual property infringement and violations of Meta/WhatsApp policies are prohibited.

### Research and data protection
Research participation is voluntary, subject to valid legal obligations. Users must ensure appropriate notices, messaging permissions and recording consent within their respective responsibilities. Corporate customers must ensure that data submitted to our systems is lawfully obtained and processed. Privacy: https://owlintelligence.co.uk/privacy-policy. Deletion: https://owlintelligence.co.uk/data-deletion.

### Third parties and AI
Services may integrate with Meta, telecommunications, cloud and AI providers; their applicable terms may also apply. AI outputs, transcripts and analyses may contain errors and should be verified before significant decisions. Liability for third-party interruptions is governed by applicable agreements, without excluding liability for our own fault or mandatory legal obligations.

### Intellectual property
Software, trademarks, designs, algorithms and system architectures belong to OWL Intelligence or respective rights holders unless otherwise agreed in writing. Rights in customer data are governed by applicable agreements and legislation.

### Availability, liability and termination
We make reasonable efforts to provide secure and continuous services. Maintenance, security requirements or infrastructure interruptions may restrict access. Unlawful use, security risks or contractual breaches may result in suspension or termination in accordance with applicable law and agreements. Liability is determined under applicable law and agreements; mandatory liability and non-waivable consumer rights remain unaffected.

### Changes and governing law
Material changes are communicated in accordance with legal and contractual requirements. The laws of the Republic of Türkiye apply, without prejudice to non-waivable consumer protections in other jurisdictions. Disputes are handled by competent authorities under applicable law.

Contact: info@owlintelligence.co.uk | https://owlintelligence.co.uk
