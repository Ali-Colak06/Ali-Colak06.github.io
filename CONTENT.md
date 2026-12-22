# Ali Çolak Portfolio — Content

## 1. Document purpose

This document is the source of truth for the **actual written content planned for the public portfolio**.

It contains approved copy/content, not implementation details.

Do not use this document to decide:

- technical architecture,
- Sanity schema,
- routing implementation,
- CSS/layout measurements,
- deployment behavior.

Those belong in the other source-of-truth documents.

Important rules:

- Preserve the approved English and Turkish wording below.
- Do not silently rewrite, polish, translate, or “improve” copy during implementation.
- Do not invent biography, credentials, experience, achievements, projects, or contact details.
- If copy needs revision later, update this file deliberately.

---

## 2. Sitemap

```text
/
├── Home (EN)
├── about
├── contact
│
├── tr
│   ├── Home (TR)
│   ├── about
│   └── contact
│
└── 404
```

Projects was added after V0; see section 11.

---

# 3. Home / Ana Sayfa

## 3.1 Hero

### English

Greeting:

> Hi, I’m Ali Çolak

Professional title:

> Mechatronics Engineering Student

Description:

> I enjoy turning ideas to life through software, electronics and mechanics.

CTA:

> About Me

### Türkçe

Karşılama:

> Merhaba, ben Ali Çolak

Profesyonel/eğitim başlığı:

> Mekatronik Mühendisliği öğrencisiyim.

Açıklama:

> Yazılım, elektronik ve mekaniği bir araya getirerek fikirleri hayata geçirmeyi seviyorum.

CTA:

> Hakkımda

---

## 3.2 Currently / Şu anda

### English

Label:

> Studying

Content:

> Mechatronics Engineering at Marmara University

Label:

> Learning

Content:

> Robotics, computer vision, embedded systems and modern web development.

Label:

> Working on

Content:

> Personal projects and Marmara Rover.

### Türkçe

Etiket:

> Eğitim

İçerik:

> Marmara Üniversitesi’nde Mekatronik Mühendisliği okuyorum.

Etiket:

> İlgi alanları

İçerik:

> Robotik, bilgisayarlı görü, gömülü sistemler ve modern web geliştirmeyi öğreniyorum.

Etiket:

> Mevcut çalışmalar

İçerik:

> Kişisel projelerim üzerinde ve Marmara Rover takımında çalışıyorum.

---

## 3.3 Contact CTA / İletişim

### English

Heading:

> Let's Connect

Description:

> If you'd like to get in touch, you can reach me here.

CTA:

> Contact Me

### Türkçe

Başlık:

> İletişime Geçelim

Açıklama:

> Benimle iletişime geçmek isterseniz, buradan ulaşabilirsiniz.

CTA:

> İletişime Geç

---

# 4. About / Hakkımda

## 4.1 Introduction / Tanıtım

### English

> I’m still at the beginning of my engineering journey, so I spend a lot of my time exploring different technologies and learning by actually using them. Over the past year, I’ve worked with things ranging from computer vision and ROS2 to embedded hardware and web development. I enjoy figuring out how things work, experimenting with them, and gradually turning what I learn into real projects.

### Türkçe

> Mühendislik yolculuğumun henüz başındayım. Bu yüzden zamanımın büyük bir kısmını farklı teknolojileri keşfederek ve onları doğrudan kullanarak öğrenmeye ayırıyorum. Geçtiğimiz yıl boyunca bilgisayarlı görü ve ROS2’den gömülü sistemlere ve web geliştirmeye kadar farklı alanlarda çalışma fırsatı buldum. Bir şeylerin nasıl çalıştığını anlamayı, yeni şeyler denemeyi ve öğrendiklerimi zamanla gerçek projelere dönüştürmeyi seviyorum.

---

## 4.2 Education / Eğitim

Current publication decision: only the Marmara University entry is included.
The owner deferred the high-school entry for now. Entry 2 below is retained as
approved reference copy, not content to publish or render until requested.

### English

Entry 1:

> **Marmara University**  
> Mechatronics Engineering  
> 2025 — Present

Entry 2:

> **OİB Mesleki ve Teknik Anadolu Lisesi**  
> Motor Vehicles Technology  
> 2020 — 2024

### Türkçe

Kayıt 1:

> **Marmara Üniversitesi**  
> Mekatronik Mühendisliği  
> 2025 — Günümüz

Kayıt 2:

> **OİB Mesleki ve Teknik Anadolu Lisesi**  
> Motorlu Araçlar Teknolojisi  
> 2020 — 2024

---

# 5. Contact / İletişim

## 5.1 English

Description:

> If you'd like to get in touch, feel free to reach out through any of the links below.

Labels:

> Email  
> GitHub  
> LinkedIn

## 5.2 Türkçe

Açıklama:

> Benimle iletişime geçmek isterseniz, aşağıdaki bağlantılardan herhangi biri üzerinden bana ulaşabilirsiniz.

Etiketler:

> E-posta  
> GitHub  
> LinkedIn

Actual Email/GitHub/LinkedIn values must come from approved site settings.

### Approved site settings — 2026-09-23

- Email: `colak.ali1928@gmail.com`
- GitHub: `https://github.com/Ali-Colak06`
- LinkedIn: `https://www.linkedin.com/in/ali-çolak-94ba8534b`

The owner supplied these public contact values. The LinkedIn URL uses HTTPS;
the supplied profile path is preserved.

Do not use design mockup placeholders such as:

```text
ali@example.com
github.com/alicolak
linkedin.com/in/alicolak
```

unless those exact values are later explicitly approved as real data.

---

# 6. 404

## 6.1 English

Heading:

> 404 — Page Not Found

Description:

> The page you're looking for doesn't exist or may have been moved.

CTA:

> Back to Home

## 6.2 Türkçe

Başlık:

> 404 — Sayfa bulunamadı

Açıklama:

> Aradığınız sayfa mevcut değil veya taşınmış olabilir.

CTA:

> Ana Sayfaya Dön

---

# 7. Navbar

## 7.1 English

> Home  
> About  
> Contact  
> EN / TR  
> ☀ / ☾

## 7.2 Türkçe

> Ana Sayfa  
> Hakkımda  
> İletişim  
> EN / TR  
> ☀ / ☾

The visual form of the language and theme controls is defined by `DESIGN.md`.

Accessible control labels from the approved interaction reference:

| Purpose | EN | TR |
| --- | --- | --- |
| Main navigation | Main navigation | Ana menü |
| Switch to dark | Switch to dark theme | Koyu temaya geç |
| Switch to light | Switch to light theme | Açık temaya geç |

---

# 8. Footer

Current conceptual content:

> Ali Çolak  
> Built with Astro & Sanity  
> © <current year> Ali Çolak

The supplied content draft currently shows `© 2026 Ali Çolak`; implementation should keep the previously agreed behavior of producing the current year dynamically rather than hard-coding 2026 permanently.

---

# 9. Profile image

A profile image is now part of V0.

The image itself is a media asset rather than written copy.

This document does not decide:

- where the image is stored,
- where it appears,
- crop/aspect ratio,
- size,
- responsive behavior,
- whether it is informative or decorative for accessibility purposes.

Those decisions belong in `SANITY.md`, `ARCHITECTURE.md`, and `DESIGN.md` as appropriate.

Do not substitute an AI-generated, stock, or placeholder portrait for the approved profile image.

---

# 10. Content intentionally absent from V0

Do not create copy for:

- Projects,
- project cards,
- project case studies,
- Skills,
- Technologies,
- Certifications,
- Experience,
- Goals,
- Outside Engineering,
- long biography,
- CV/Resume section,
- Blog,
- testimonials.

These are outside the current public content scope.

---

# 11. Projects

**Approved by the owner — 2026-12-22.** This supersedes the Projects and Marmara Rover
exclusions in sections 2 and 10. LogWise and Iron Man Arc Reactor Clock remain
unpublished. Do not claim tested autonomous driving, and do not add metrics.

## 11.1 Fixed interface copy

| Item | English | Turkish |
|---|---|---|
| Navigation / list heading / back link | Projects | Projeler |
| List introduction | Projects I’ve worked on and what I contributed to them. | Üzerinde çalıştığım projeler ve bu projelerdeki katkılarım. |
| Detail link | View project | Projeyi incele |
| Fact labels | Role, Date, Status, Technologies | Rol, Tarih, Durum, Teknolojiler |
| Status values | Ongoing, Completed | Devam ediyor, Tamamlandı |
| Section headings | About the project, My contribution, Outcome, Gallery, Links | Proje hakkında, Benim katkım, Sonuç, Galeri, Bağlantılar |

## 11.2 Marmara Rover

Slug: `marmara-rover`. Images and links will be supplied later.

### English

Title: Marmara Rover

Summary:

> I work on computer vision, embedded software and autonomous movement for competition vehicles as a member of Marmara Rover, a team based at Marmara University.

- Role: Software Team Member
- Date: 2025–2026 season – present
- Status: Ongoing
- Technologies: ROS2, YOLO, image segmentation, Jetson Orin Nano

About the project:

> Marmara Rover is a student team based at Marmara University that develops unmanned ground vehicles and rovers. The team builds vehicles for competitions such as TEKNOFEST, the European Rover Challenge (ERC) and the University Rover Challenge. I’m part of the software team and have worked on the TEKNOFEST and ERC vehicles.

My contribution:

> I handled most of the computer vision work, from preparing datasets to training models. I trained YOLO models to detect signs, obstacles and targets. For ERC, I also developed image segmentation models that separate classes such as soil, rocks and sky in Mars-like terrain.
>
> I worked with the team on the embedded software running on the vehicle’s Jetson Orin Nano. I also helped write the autonomous movement code for the TEKNOFEST and ERC vehicles. We developed all of the vehicle software with ROS2.

Outcome:

> The models I trained could detect and track their target objects in real-world conditions. In the 2025–2026 season, we reached the finals of the TEKNOFEST Unmanned Ground Vehicle Competition and took part at the competition site in Mardin. We’re now working towards competing again this season.

### Turkish

Title: Marmara Rover

Summary:

> Marmara Üniversitesi bünyesindeki Marmara Rover takımında, yarışma araçları için görüntü işleme, gömülü yazılım ve otonom hareket üzerinde çalışıyorum.

- Role: Yazılım Birimi Üyesi
- Date: 2025-2026 dönemi – devam ediyor
- Status: Devam ediyor
- Technologies: ROS2, YOLO, görüntü bölütleme, Jetson Orin Nano

About the project:

> Marmara Rover, Marmara Üniversitesi bünyesinde insansız kara araçları ve rover'lar geliştiren bir öğrenci takımı. Takım; TEKNOFEST, European Rover Challenge (ERC) ve University Rover Challenge gibi yarışmalar için araç üretiyor. Ben yazılım biriminde, TEKNOFEST ve ERC araçları için çalıştım.

My contribution:

> Görüntü işleme çalışmalarının büyük bölümünü, veri seti hazırlamadan model eğitimine kadar ben üstlendim. YOLO ile tabela, engel ve hedef tespiti yapan modeller eğittim. ERC için de Mars benzeri arazide toprak, kaya ve gökyüzü gibi sınıfları ayıran görüntü bölütleme modelleri geliştirdim.
>
> Ekiple birlikte, araçtaki Jetson Orin Nano üzerinde çalışan gömülü yazılımda görev aldım. TEKNOFEST ve ERC araçlarının otonom hareket kodlarının yazılmasında da çalıştım. Araç yazılımının tamamını ROS2 ile geliştirdik.

Outcome:

> Eğittiğim modeller, hedef nesneleri gerçek ortamda tespit ve takip edebildi. 2025-2026 döneminde TEKNOFEST İnsansız Kara Aracı Yarışması'nda finale kaldık ve Mardin'deki yarışma alanında yer aldık. Bu dönem yarışmalara yeniden katılmak için çalışıyoruz.

---

# 12. Copy integrity rules

AI coding agents must not:

- rewrite approved copy without instruction,
- make the biography sound more senior than it is,
- invent employment history,
- invent awards,
- invent certificates,
- invent project results,
- invent metrics,
- invent client work,
- invent contact details,
- silently change school names,
- silently change dates,
- silently “correct” English or Turkish copy.

If copy needs improvement, propose it separately rather than modifying the source of truth during implementation.

---

# 13. Source-of-truth boundary

| Question | Source |
|---|---|
| Product scope | `PROJECT_SPEC.md` |
| Architecture | `ARCHITECTURE.md` |
| CMS model | `SANITY.md` |
| Exact copy | `CONTENT.md` |
| Visual design | `DESIGN.md` |
| AI coding behavior | `AGENTS.md` |
