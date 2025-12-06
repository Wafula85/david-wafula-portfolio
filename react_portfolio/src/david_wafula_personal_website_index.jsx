# David Wafula — Full Multi‑Page Website (all files)

Below are all website files for the **David Wafula** multi-page site. Each code block is a separate file — copy each into your local project folder using the path shown above the code block.

---

## Project structure
```
DavidWafulaWebsite/
├── index.html
├── index1.html
├── index2.html
├── about.html
├── resume.html
├── services.html
├── query.html
├── blog.html
├── contact.html
├── davidwafula.html
└── assets/
    ├── style.css
    └── script.js
└── images/
    ├── profile.jpg (placeholder)
    └── logo.png (optional)
```

---

### `index.html` (Home)
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>David Wafula — Home</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="wide">
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="index.html">David Wafula</a>
      <nav class="main-nav">
        <a href="about.html">About</a>
        <a href="services.html">Services</a>
        <a href="blog.html">Blog</a>
        <a href="resume.html">Resume</a>
        <a href="contact.html">Contact</a>
      </nav>
      <button id="menuToggle" class="hamburger">☰</button>
    </div>
  </header>

  <main class="wrap hero">
    <section class="intro">
      <img src="images/profile.jpg" alt="David Wafula" class="profile-photo">
      <h1>David Wafula</h1>
      <p class="tagline">ICT Professional | Writer | Web Developer | Data Entry Specialist</p>
      <p class="lead">As a detail-oriented and tech-savvy individual with a Diploma in ICT, I'm eager to leverage my skills in writing, web design and development, data entry, transcription, and word typing to deliver high-quality work. With a strong foundation in ICT, I'm excited to learn and grow in the freelancing world.</p>
      <div class="cta">
        <a class="btn" href="services.html">View Services</a>
        <a class="btn ghost" href="contact.html">Hire Me</a>
      </div>
    </section>

    <aside class="highlights">
      <div class="card">
        <h3>Skills</h3>
        <ul>
          <li>Writing (Articles, Blog Posts, Website Content)</li>
          <li>Web Design & Development (HTML, CSS, JavaScript)</li>
          <li>Data Entry (Accurate and Efficient)</li>
          <li>Transcription (Audio/Video)</li>
          <li>Word Typing (Fast and Accurate)</li>
        </ul>
      </div>

      <div class="card contact-card">
        <h3>Contact</h3>
        <p>Email: <a href="mailto:wafuladavid819@gmail.com">wafuladavid819@gmail.com</a></p>
        <p>Phone: <a href="tel:+254719402224">+254 719 402 224</a></p>
        <div class="socials">
          <a href="https://www.facebook.com/" target="_blank">Facebook</a>
          <a href="https://www.upwork.com/" target="_blank">Upwork</a>
          <a href="https://medium.com/@wafuladavid819" target="_blank">Medium</a>
          <a href="https://www.linkedin.com/in/david-wafula-93b0a8189" target="_blank">LinkedIn</a>
          <a href="https://www.fiverr.com/daviwaf/buying?source=avatar_menu_profile" target="_blank">Fiverr</a>
        </div>
      </div>

    </aside>
  </main>

  <section class="wrap features">
    <h2>Featured Work</h2>
    <div class="grid">
      <article class="card">
        <h4>Personal Blog</h4>
        <p>Writing/sample posts covering community issues, ICT tips, and freelancing guidance.</p>
      </article>
      <article class="card">
        <h4>Landing Page</h4>
        <p>HTML/CSS/JavaScript landing and promotional pages for clients.</p>
      </article>
      <article class="card">
        <h4>Data Entry & Reports</h4>
        <p>High-accuracy data entry and dataset clean-up for reporting.</p>
      </article>
      <article class="card">
        <h4>Transcription</h4>
        <p>Audio/video transcription with timestamps and speaker labels.</p>
      </article>
    </div>
  </section>

  <footer class="site-footer">
    <div class="wrap">
      <p>&copy; <span id="year"></span> David Wafula — ICT Professional.</p>
      <nav class="footer-nav"><a href="davidwafula.html">Brand</a> · <a href="query.html">Query</a></nav>
    </div>
  </footer>

  <script src="assets/script.js"></script>
</body>
</html>
```

---

### `index1.html` (Alternate Landing)
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>David Wafula — Landing A</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="wide alt">
  <header class="site-header">
    <div class="wrap">
      <a class="brand" href="index1.html">DW</a>
      <nav class="main-nav"><a href="index.html">Home</a><a href="about.html">About</a><a href="services.html">Services</a></nav>
    </div>
  </header>

  <main class="wrap centered">
    <h1>Welcome — I'm David</h1>
    <p class="lead">ICT Professional & Writer. I build web experiences and create clear, impactful content.</p>
    <div class="cta"><a class="btn" href="resume.html">See Resume</a></div>
  </main>

  <footer class="site-footer"><div class="wrap"><p>&copy; <span id="year2"></span> — David Wafula</p></div></footer>
  <script>document.getElementById('year2').textContent = new Date().getFullYear();</script>
</body>
</html>
```

---

### `index2.html` (Alternate Landing B)
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>David Wafula — Landing B</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="wide alt2">
  <header class="site-header"><div class="wrap"><a class="brand" href="index2.html">David Wafula</a></div></header>
  <main class="wrap centered">
    <h1>Professional ICT Services</h1>
    <p class="lead">Delivering reliable freelance services: writing, web development, data entry and transcription.</p>
    <p><a class="btn" href="contact.html">Contact Me</a></p>
  </main>
  <footer class="site-footer"><div class="wrap"><p>&copy; <span id="year3"></span> DW</p></div></footer>
  <script>document.getElementById('year3').textContent = new Date().getFullYear();</script>
</body>
</html>
```

---

### `about.html`
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>About — David Wafula</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="wide">
  <header class="site-header"><div class="wrap"><a class="brand" href="index.html">David Wafula</a><nav class="main-nav"><a href="resume.html">Resume</a><a href="blog.html">Blog</a><a href="contact.html">Contact</a></nav></div></header>
  <main class="wrap">
    <h1>About Me</h1>
    <div class="two-col">
      <div>
        <img src="images/profile.jpg" alt="David Wafula" class="profile-photo wide-photo">
      </div>
      <div>
        <p>I'm a detail-oriented and tech-savvy individual with a Diploma in ICT. I bring practical experience as a sound engineer at KBC Kisumu and data entry work for IEBC during the general elections and senatorial by-elections in Bungoma County. I'm the founder of K_BEAT RECORDS PRODUCTION and passionate about audio production, web design, and community-focused writing.</p>

        <h3>Values & Approach</h3>
        <ul>
          <li>Clear communication and timely delivery.</li>
          <li>Continuous learning and improvement.</li>
          <li>Accuracy and attention to detail in data work and writing.</li>
        </ul>
      </div>
    </div>
  </main>
  <footer class="site-footer"><div class="wrap"><p>&copy; <span id="year4"></span> — David Wafula</p></div></footer>
  <script>document.getElementById('year4').textContent = new Date().getFullYear();</script>
</body>
</html>
```

---

### `resume.html` (CV / Resume)
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Resume — David Wafula</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="wide">
  <header class="site-header"><div class="wrap"><a class="brand" href="index.html">David Wafula</a><nav class="main-nav"><a href="about.html">About</a><a href="contact.html">Contact</a></nav></div></header>
  <main class="wrap resume">
    <h1>David Wafula</h1>
    <p class="small">ICT Professional | Writer | Web Developer | Data Entry Specialist</p>

    <section class="card">
      <h2>Contact</h2>
      <p>Email: <a href="mailto:wafuladavid819@gmail.com">wafuladavid819@gmail.com</a> • Phone: <a href="tel:+254719402224">+254 719 402 224</a></p>
    </section>

    <section class="card">
      <h2>Professional Summary</h2>
      <p>Detail-oriented ICT professional with experience in sound engineering (KBC Kisumu), data entry for IEBC, and music production with K_BEAT RECORDS PRODUCTION. Strong skills in writing, web development (HTML/CSS/JS), transcription and high-volume accurate data entry.</p>
    </section>

    <section class="card two-col">
      <div>
        <h3>Experience</h3>
        <h4>Sound Engineer — KBC Kisumu</h4>
        <p class="small">Handled studio and live sound tasks, mixing, and post-production.</p>
        <h4>Data Entry Clerk — IEBC</h4>
        <p class="small">High-volume accurate entry for electoral data during national and county elections.</p>
        <h4>Founder — K_BEAT RECORDS PRODUCTION</h4>
        <p class="small">Music production, mixing, and project management.</p>
      </div>
      <div>
        <h3>Education</h3>
        <p>Diploma in ICT</p>

        <h3>Skills</h3>
        <ul>
          <li>HTML, CSS, JavaScript</li>
          <li>Writing & Editing (Articles, Blogs)</li>
          <li>Data Entry & Spreadsheet Work</li>
          <li>Transcription & Typing</li>
        </ul>
      </div>
    </section>

    <section class="card">
      <h3>Download</h3>
      <p><a class="btn" href="files/David_Wafula_CV.pdf" download>Download as PDF (placeholder)</a></p>
    </section>
  </main>
  <footer class="site-footer"><div class="wrap"><p>&copy; <span id="year5"></span> — Resume</p></div></footer>
  <script>document.getElementById('year5').textContent = new Date().getFullYear();</script>
</body>
</html>
```

---

### `services.html`
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Services — David Wafula</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="wide">
  <header class="site-header"><div class="wrap"><a class="brand" href="index.html">DW</a><nav class="main-nav"><a href="contact.html">Contact</a><a href="query.html">Query</a></nav></div></header>
  <main class="wrap">
    <h1>Services</h1>
    <p class="lead">I offer a range of professional services tailored to individuals and small businesses.</p>

    <section class="grid">
      <article class="card">
        <h3>Writing & Content</h3>
        <p>Articles, blog posts, website content, editing and proofreading. I research topics thoroughly and deliver clear, engaging copy that connects with readers.</p>
        <ul>
          <li>Blog posts & articles</li>
          <li>Website copy</li>
          <li>Content editing</li>
        </ul>
      </article>

      <article class="card">
        <h3>Web Design & Development</h3>
        <p>Responsive landing pages, personal portfolios and small-business websites using HTML, CSS and JavaScript.</p>
        <ul>
          <li>Static websites</li>
          <li>Landing pages</li>
          <li>Maintenance & updates</li>
        </ul>
      </article>

      <article class="card">
        <h3>Data Entry & Spreadsheets</h3>
        <p>High-accuracy data entry, cleaning, and simple analysis in Excel/Google Sheets.</p>
        <ul><li>Data cleanup</li><li>Spreadsheet formatting</li></ul>
      </article>

      <article class="card">
        <h3>Transcription & Typing</h3>
        <p>Accurate transcriptions with timestamps and speaker labeling. Fast word typing and document preparation.</p>
      </article>
    </section>

    <section class="card">
      <h3>Pricing & Turnaround</h3>
      <p>Pricing depends on project scope. Typical turnaround for short projects: 24–72 hours. Contact me with details for a quote.</p>
      <a class="btn" href="query.html">Request a Quote</a>
    </section>
  </main>
  <footer class="site-footer"><div class="wrap"><p>&copy; <span id="year6"></span> Services</p></div></footer>
  <script>document.getElementById('year6').textContent = new Date().getFullYear();</script>
</body>
</html>
```

---

### `query.html` (Service inquiry form)
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Query — Request a Quote</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="wide">
  <header class="site-header"><div class="wrap"><a class="brand" href="index.html">DW</a><nav class="main-nav"><a href="services.html">Services</a><a href="contact.html">Contact</a></nav></div></header>
  <main class="wrap">
    <h1>Service Inquiry / Quote Request</h1>
    <p class="small">Fill in the details below and I'll get back to you with a tailored quote.</p>

    <form id="queryForm" class="card form-card">
      <label for="qname">Full name</label>
      <input id="qname" name="name" required>
      <label for="qemail">Email</label>
      <input id="qemail" name="email" type="email" required>
      <label for="service">Service required</label>
      <select id="service" name="service"><option>Writing</option><option>Web Development</option><option>Data Entry</option><option>Transcription</option></select>
      <label for="details">Project details</label>
      <textarea id="details" name="details" rows="6" required></textarea>
      <div style="margin-top:10px"><button class="btn" type="submit">Send Query</button></div>
    </form>
  </main>
  <footer class="site-footer"><div class="wrap"><p>&copy; <span id="year7"></span> Inquiry</p></div></footer>
  <script>
    document.getElementById('year7').textContent = new Date().getFullYear();
    document.getElementById('queryForm').addEventListener('submit', function(e){
      e.preventDefault();
      alert('Thank you — your inquiry was received locally. Contact: wafuladavid819@gmail.com');
      this.reset();
    });
  </script>
</body>
</html>
```

---

### `blog.html` (Blog Home)
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Blog — David Wafula</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="wide">
  <header class="site-header"><div class="wrap"><a class="brand" href="index.html">DW</a><nav class="main-nav"><a href="about.html">About</a><a href="contact.html">Contact</a></nav></div></header>
  <main class="wrap">
    <h1>Blog</h1>
    <p class="small">Thoughts on ICT, freelancing, and community development. (Sample posts below — replace with your own.)</p>

    <section class="card post-list">
      <article class="post">
        <h3><a href="#">How ICT Can Strengthen Local Communities</a></h3>
        <p class="small">An overview of small ICT projects that make a local impact.</p>
      </article>
      <article class="post">
        <h3><a href="#">Getting Started as a Freelancer in Kenya</a></h3>
        <p class="small">Practical tips for setting up profiles, pitching, and delivering work.</p>
      </article>
    </section>
  </main>
  <footer class="site-footer"><div class="wrap"><p>&copy; <span id="year8"></span> Blog</p></div></footer>
  <script>document.getElementById('year8').textContent = new Date().getFullYear();</script>
</body>
</html>
```

---

### `contact.html`
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Contact — David Wafula</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="wide">
  <header class="site-header"><div class="wrap"><a class="brand" href="index.html">DW</a><nav class="main-nav"><a href="services.html">Services</a><a href="resume.html">Resume</a></nav></div></header>
  <main class="wrap">
    <h1>Contact Me</h1>
    <p class="small">I'd love to hear from you. Send a message or reach me directly using the contacts below.</p>

    <div class="two-col">
      <div>
        <form id="contactForm2" class="card form-card">
          <label for="name2">Name</label>
          <input id="name2" required>
          <label for="email2">Email</label>
          <input id="email2" type="email" required>
          <label for="msg">Message</label>
          <textarea id="msg" rows="6" required></textarea>
          <div style="margin-top:10px"><button class="btn" type="submit">Send Message</button></div>
        </form>
      </div>
      <aside class="card">
        <h3>Direct Contacts</h3>
        <p>Email: <a href="mailto:wafuladavid819@gmail.com">wafuladavid819@gmail.com</a></p>
        <p>Phone: <a href="tel:+254719402224">+254 719 402 224</a></p>
        <h4>Profiles</h4>
        <ul>
          <li><a href="https://medium.com/@wafuladavid819">Medium</a></li>
          <li><a href="https://www.linkedin.com/in/david-wafula-93b0a8189">LinkedIn</a></li>
        </ul>
      </aside>
    </div>
  </main>
  <footer class="site-footer"><div class="wrap"><p>&copy; <span id="year9"></span> Contact</p></div></footer>
  <script>
    document.getElementById('year9').textContent = new Date().getFullYear();
    document.getElementById('contactForm2').addEventListener('submit', function(e){
      e.preventDefault();
      alert('Thanks — message captured locally. Use wafuladavid819@gmail.com for direct contact.');
      this.reset();
    });
  </script>
</body>
</html>
```

---

### `davidwafula.html` (Personal brand page)
```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>DavidWafula — Brand</title>
  <link rel="stylesheet" href="assets/style.css">
</head>
<body class="wide brand">
  <header class="site-header"><div class="wrap"><a class="brand" href="index.html">DW Brand</a><nav class="main-nav"><a href="about.html">About</a><a href="services.html">Services</a></nav></div></header>
  <main class="wrap">
    <h1>DavidWafula</h1>
    <p class="lead">A personal brand focused on technology, creative writing and reliable freelance delivery.</p>
    <section class="card">
      <h3>Mission</h3>
      <p>To provide high-quality digital services that empower local communities and support clients with trustworthy delivery.</p>
    </section>
  </main>
  <footer class="site-footer"><div class="wrap"><p>&copy; <span id="yeardw"></span> DavidWafula</p></div></footer>
  <script>document.getElementById('yeardw').textContent = new Date().getFullYear();</script>
</body>
</html>
```

---

### `assets/style.css`
```css
:root{--bg:#071328;--card:#0d1b2a;--muted:#9fb0c8;--accent:#06b6d4;--accent2:#3b82f6}
*{box-sizing:border-box}
html,body{margin:0;padding:0;font-family:Inter,system-ui,Segoe UI,Roboto,Arial;background:var(--bg);color:#e6eef6}
.wrap{max-width:1200px;margin:0 auto;padding:28px}
.wide .wrap{max-width:1400px}
.site-header{background:rgba(255,255,255,0.02);border-bottom:1px solid rgba(255,255,255,0.03)}
.site-header .wrap{display:flex;align-items:center;gap:20px}
.brand{font-weight:700;letter-spacing:0.4px;color:#fff;text-decoration:none}
.main-nav{margin-left:auto;display:flex;gap:14px}
.main-nav a{color:var(--muted);text-decoration:none;padding:10px}
.hamburger{display:none}
.hero{display:flex;gap:24px;align-items:flex-start}
.profile-photo{width:220px;height:220px;border-radius:10px;object-fit:cover;border:2px solid rgba(255,255,255,0.04)}
.wide-photo{width:100%;max-width:420px}
.intro h1{margin:6px 0 0}
.tagline{color:var(--muted)}
.lead{margin-top:12px;color:var(--muted);max-width:75%}
.cta{margin-top:14px}
.btn{background:linear-gradient(90deg,var(--accent),var(--accent2));color:#04111a;padding:10px 14px;border-radius:8px;text-decoration:none;font-weight:600}
.btn.ghost{background:transparent;border:1px solid rgba(255,255,255,0.04);color:var(--muted)}
.card{background:var(--card);padding:16px;border-radius:10px;border:1px solid rgba(255,255,255,0.03);margin-bottom:12px}
.features .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
.two-col{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.post-list .post{padding:10px 0;border-bottom:1px dashed rgba(255,255,255,0.02)}
.small{color:var(--muted)}
.form-card input, .form-card textarea, select{width:100%;padding:10px;margin-top:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.03);background:transparent;color:inherit}
.contact-card .socials a{display:inline-block;margin-right:8px;color:var(--muted);text-decoration:none}
.site-footer{border-top:1px solid rgba(255,255,255,0.02);margin-top:26px}
.site-footer .wrap{display:flex;justify-content:space-between;align-items:center;padding:16px 28px}
@media(max-width:900px){
  .two-col{grid-template-columns:1fr}
  .hero{flex-direction:column}
  .main-nav{display:none}
  .hamburger{display:inline-block;margin-left:auto;background:transparent;border:none;color:var(--muted);font-size:20px}
}
```

---

### `assets/script.js`
```js
// Basic interactivity for the multi-page site
(function(){
  // Mobile menu toggle
  var btn = document.getElementById('menuToggle');
  if(btn){
    btn.addEventListener('click', function(){
      var nav = document.querySelector('.main-nav');
      if(nav) nav.style.display = (nav.style.display === 'flex') ? 'none' : 'flex';
    });
  }

  // Set year in footer where generic id is used
  try{document.querySelectorAll('#year, #year2, #year3, #year4, #year5, #year6, #year7, #year8, #year9, #yeardw').forEach(function(el){el.textContent = new Date().getFullYear();});}catch(e){}

  // Simple contact forms: local alert — replace with real backend later
  var form = document.getElementById('contactForm2');
  if(form){form.addEventListener('submit', function(e){e.preventDefault();alert('Thanks — message captured locally. Email: wafuladavid819@gmail.com');form.reset();});}

})();
```

---

### Notes & next steps
- **Images**: Put your real photo at `images/profile.jpg`. Use `logo.png` if you have a logo.
- **CV file**: Replace the placeholder `files/David_Wafula_CV.pdf` with your actual CV file and ensure `files/` folder exists.
- **Hosting**: You can host these static files on GitHub Pages, Netlify, Vercel (static), or any web host.
- **Forms**: Forms currently show a JavaScript alert locally. To receive messages by email, connect forms to Formspree, Netlify Forms, or implement a server endpoint.

If this looks good I can:
- Add real images and update content with your uploaded photo.
- Bundle these files into a ZIP and provide a download link.
- Convert to a React+Tailwind version or a single-page app.

---

*I've placed the complete multi-page website content in this canvas document. Open the canvas to copy each file into your project folder.*
