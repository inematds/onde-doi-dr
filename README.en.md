# Onde Dói DR

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

[![Onde Dói DR](guia/assets/banner-en.jpg)](https://inematds.github.io/onde-doi-dr/guia/en/)

## What it is

A free dashboard for doctors and physical therapists to follow up with patients experiencing pain between appointments.
During the appointment, the clinician selects the exercises, sets how much to do, signs the plan, and shares it via a
link or QR code. The patient sees an animated illustration of each exercise, checks off what they did, and records their
pain on a scale of 0 to 10 each day. When the patient sends a report through WhatsApp, the clinician’s dashboard shows
the numbers and flags any alerts. It runs in the browser without an account or a server and does not provide diagnoses.

- **Clinician dashboard:** https://inematds.github.io/onde-doi-dr/app/profissional/
- **Patient screen** (opens from the plan link): https://inematds.github.io/onde-doi-dr/app/paciente/
- **Guide:** https://inematds.github.io/onde-doi-dr/guia/en/
- **Build from scratch:** [PLAYBOOK.en.md](PLAYBOOK.en.md) · **What’s next:** [ROADMAP.en.md](ROADMAP.en.md)
- **Sources for each exercise and alert:** [FONTES.md](FONTES.md) (in Portuguese)
- **Companion project for patients to use on their own:** [Onde Dói](https://github.com/inematds/onde-doi)

## Ask your AI

```
Read the repository at https://github.com/inematds/onde-doi-dr (the README.en.md, FONTES.md, ROADMAP.en.md, and the app folder).
Explain in plain language how a doctor or physical therapist would use this with patients, what the system does,
and what it does not do. Do not install or change anything until I say yes.
```

## How it works for clinicians and patients

| | Clinician | Patient |
|---|---|---|
| At the appointment | Selects exercises (16 across 8 body regions), sets how much to do, chooses when to be alerted, and signs the plan | Scans the QR code or receives the link and agrees to follow-up |
| Every day | — | Views the illustrations, checks off completed exercises, records pain from 0 to 10, and indicates whether any warning signs appeared |
| Pain reaches the threshold or a warning sign appears | — | The app tells the patient to stop the exercises for the day, explains when to call emergency services (192), and asks them to send the report |
| At the agreed time | Opens the report link on a phone or computer, and the dashboard on that device updates | Taps “Send report via WhatsApp” |
| On the dashboard | Sees the figures at the top (patients with alerts, overdue reports, patients being followed, completed exercises, and average pain), the “Needs your attention” list, and each patient’s progress | — |

**What the system does not do:** It sends no automatic notifications. The clinician only sees what the patient sends.
It provides no diagnoses, stores no data on a server, and charges no fees. Check your professional board’s rules
before providing guidance remotely.

## How much it costs

Nothing: the guide, the dashboard, and the patient app are free, with no sign-up and no usage fees. You and your patient only need a web browser, an internet connection, and preferably WhatsApp. AI is optional, for explaining or modifying the project, and it uses the AI subscription you already have.

- **🧠 AI:** Optional. It explains the project or helps you build your own version, using the kit's ready-made prompts. It counts toward your subscription's usage limit. The dashboard and the app don't use AI.
- **⚙️ Software, no AI:** The plan, the QR code, the diary, the alerts, and the dashboard's key numbers run in the browser, without using any AI. The data stays on each device.
- **🔌 External service:** There's no paid API and no key. The app just opens WhatsApp with the message ready, and the person taps send. The fonts on the screens come from Google Fonts.

## What’s in the kit

This kit helps you build your patient's exercise plan during the visit and track their pain, the exercises they did, and any alerts through the reports they send. Here’s what you get:

**The main parts**

- **[Clinician dashboard](app/profissional/index.html)**: shows the key numbers at the top, the "Precisa de você" list, and each patient's pain over time.
- **[Plan with link and QR code](app/profissional/index.html)**: combines exercises, how much to do, and alert thresholds into a plan with your name on it, ready to share by link or QR code.
- **[Patient diary](app/paciente/index.html)**: shows an animation of each exercise, saves the pain rating from 0 to 10, and prepares the report the patient sends via WhatsApp.
- **[Exercise catalog](app/comum/catalogo.js)**: brings together 16 exercises for 8 areas of the body, with steps, a suggested amount, what to avoid, and the source of each one.
- **[Alert rules](app/comum/elo.js)**: calculates five alerts: warning sign, high pain, rising pain, missing report, and few exercises completed.

**What else is included**

- **[Sample patients](app/profissional/index.html)**: fills the dashboard with four fictional patients, so you can see the alerts before using it with a real patient.
- **[Backup](app/profissional/index.html)**: downloads the dashboard data to a file that you can open again on another computer.
- **[List of sources and precautions (in Portuguese)](FONTES.md)**: tells you which health handout each exercise came from and what to check before recommending it.
- **[Playbook](PLAYBOOK.en.md)**: teaches you to build a small version from scratch, in 8 steps, with a ready-made prompt for the AI to complete the rest.
- **[Terminal commands](kit/dr.js)**: lists the exercises, generates a plan link, and shows what a link contains; requires Node, a free program.
- **[Automated tests](tests)**: checks the rules and the path from plan to report; it's for anyone who will change the code and requires Node.
- **[Roadmap of what comes next](ROADMAP.en.md)**: separates what's already done from what still needs to be built, such as automatic adjustment of how much to do and real-time notifications.

---

## Technical setup

The commands and tests require Node.js 18 or later. The pages themselves only need a browser.

```bash
git clone https://github.com/inematds/onde-doi-dr && cd onde-doi-dr
python3 -m http.server 8000               # painel em http://localhost:8000/app/profissional/
node --test tests/teste.js                # 18 testes do núcleo
npm i -D playwright && npx playwright install chromium   # uma vez, para o teste no navegador
node tests/navegador.mjs                  # ponta a ponta no navegador
node kit/dr.js movimentos                 # lista os movimentos
node kit/dr.js plano --pac "Ana" --mov ponte,gato --pro "Dra. X"   # gera o link do plano
node kit/dr.js ler "<link do plano ou do relatório>"              # mostra o que tem no link
```

| File | Purpose |
|---|---|
| `app/profissional/index.html` | Dashboard with a profile, new plans with links and QR codes, figures, alerts, patient details, and backup |
| `app/paciente/index.html` | Consent, pain scale, warning signs, animated exercises, WhatsApp reporting, and calendar reminder |
| `app/comum/elo.js` | Core logic for plans, daily logs, reports, alerts, and dashboard figures |
| `app/comum/catalogo.js`, `motor.js` | Exercises and illustrations copied as-is from [onde-doi](https://github.com/inematds/onde-doi) (commit recorded in `ORIGEM-onde-doi.txt`) |
| `app/comum/qrcode.js` | QR code generator (qrcode-generator, MIT) |
| `kit/dr.js` | Command-line interface |
| `tests/teste.js`, `tests/navegador.mjs` | Tests |

**How the data moves.** The plan is stored in the link after the `#`. That part of the address stays on the device
when the page loads. The daily log stays in the patient’s phone browser’s `localStorage`. The report also goes back to
the clinician as a link, this time with `#r=`. The dashboard reads it and stores it in the clinician’s browser
`localStorage`. The report includes the plan, so opening it on a device that doesn’t yet have that patient adds
the patient there too. Each device stores its own dashboard data. Use the backup to combine data from different
devices. Everything is serialized as JSON, compressed with deflate, and encoded in base64url. All text received
through a link is sanitized and displayed as plain text.

**Alerts** (rules in `avaliar()`, `app/comum/elo.js`):

| Alert | When it appears | Color |
|---|---|---|
| Warning sign | The patient reported a warning sign (general or specific to a body region in the plan) | Red |
| High pain | Latest pain score ≥ plan threshold (default 7) | Red |
| Rising pain | Latest pain score − lowest pain score in the first 3 entries ≥ threshold (default 3) | Red |
| Missing report | Days since the last report ≥ threshold (default 3) | Yellow |
| Low exercise completion | Less than 50% completed in the last 7 days | Yellow |

“Acknowledge” clears red alerts the clinician has reviewed. If a problem is recorded on a new day, the alert reappears.

**Tests.** `tests/teste.js` covers sending the plan and report via links, validating and sanitizing incoming data
(lengths, unknown exercises, invalid dates, and oversized codes), region-specific warning signs, daily entries, each
alert, acknowledgment and adherence, dashboard figures, HTML escaping, the WhatsApp link, the calendar reminder,
the chart, and the command-line interface. `tests/navegador.mjs` runs the entire workflow in two browsers (clinician
and patient) and checks that HTML in a name is treated as text and that reports for unknown plans are rejected.

## The process from start to finish

1. 🧠 Decide what to change (a new exercise, an alert rule, or a screen).
2. 🤖 For a new exercise or body region, add it to [onde-doi](https://github.com/inematds/onde-doi) first and include its source. Then copy `catalogo.js` and `motor.js` to `app/comum/` and update `ORIGEM-onde-doi.txt`.
3. 🤖 For a change to an alert rule or dashboard figure, update `app/comum/elo.js` and the corresponding test in `tests/teste.js`.
4. ⚙️ Run `node --test tests/teste.js` and `node tests/navegador.mjs`.
5. 🧠 Open the dashboard using “View with sample patients” and review the screens.
6. 🤖 Update the guide (`guia/`) and the README files if anything visible to users changes.
7. 🧠 Run `git commit` and `git push`. GitHub Pages publishes automatically.

## Limitations

The exercises come from patient handouts (NHS, Versus Arthritis, AAOS), some of which are intended for people with
arthritis or recovering from an injury. The exercise collection has yet to be reviewed by a physical therapist. The
clinician who signs the plan decides which exercises are appropriate. Dashboard data is stored in the browser, so
clearing browser data removes it. The backup lets users save a copy. The clinician only sees what the patient sends.