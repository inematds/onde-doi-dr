# Onde Dói DR Roadmap

## Version 1 — complete (December 16, 2026)

The healthcare professional sees the patient, creates the plan, and follows up. Only the dashboard alerts are automated.

- The professional signs the plan with their name and professional registration number and shares it via a link or QR code.
- The patient agrees to follow-up, watches animated demonstrations of the movements, and logs pain and warning signs daily.
- If pain reaches the threshold or a warning sign appears, the patient app tells the patient to stop for the day and send the report.
- The patient sends the report via WhatsApp, and the dashboard reads it and updates.
- The dashboard shows summary figures at the top, a “Needs your attention” list, pain trends, and each patient’s daily history.
- No server, no sign-up, and free to use.

## Version 2 — automated support after the consultation (planned)

Nei’s request (December 16, 2026): "versao2 pode ser automatico depois do paciente ter feito uma consulta ele tem o
sitema automatizado para ajudar. e claro o medico vai ter monitoramentos e alertas" (Version 2 can be automated. After the patient has had a consultation, they have the automated system to help them. And of course, the doctor will have monitoring tools and alerts.)

One rule still applies. **The system never prescribes without approval.** It makes adjustments within the rules the professional has signed off on and sends notifications.

| Step | What it does | Requirements |
|---|---|---|
| 2.0 Custom movement | A field where the professional can describe a movement of their own (text only, with no illustration) in addition to the 16 in the catalog. | A clear notice identifying the professional as the source is the only new requirement |
| 2.1 Rule-based progression | The professional sets a rule in the plan: “If pain stays at ≤ 3 for N days with ≥ 80% completion, go up one level. If pain goes above 5, go down one level.” The patient app applies the rule and records the change in the report. | Dosage levels for each movement in the catalog, with a source |
| 2.2 Phone reminder | A daily notification that requires no calendar file download. | Installable app (PWA) with a service worker |
| 2.3 Automatic reporting | The daily log goes to the professional automatically, with no need for the patient to tap Send. | A server, which brings LGPD requirements for consent, hosting, and access |
| 2.4 Real-time alert | The system immediately notifies the professional when a warning sign appears, via WhatsApp, email, or a notification. | A server and step 2.3 |
| 2.5 Dashboard across devices | The professional can use the same dashboard on their computer and phone, and the clinic team can access it too. | A server and sign-in |
| 2.6 Suggested plan | The system suggests movements based on the concern recorded during the consultation. The professional approves or edits the suggestions. | Clinical review of the movements |

Before step 2.3, confirm the professional councils’ rules (CFM and COFFITO) on remote monitoring and whether automatic adjustments would make the system qualify as health software under Anvisa rules. Have a physical therapist review all 16 movements before promoting the system to clinics.