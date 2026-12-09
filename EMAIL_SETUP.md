# ReelFace Form Delivery

Both forms — the booking enquiry on the home page and the contact form on `/contact` —
hand the message to the visitor's own email app. There is no server-side email pipeline.

## How it works

1. The visitor fills in the form and submits.
2. The site opens a `mailto:` draft addressed to **thereelface@gmail.com**, with the
   subject and all form fields pre-filled in the body.
3. The visitor sends the draft from their mail app; the enquiry arrives in that inbox.
4. The page shows a status line with the address and a WhatsApp number
   (+91 9505613553) in case no mail app is configured.

## Where it lives

- `src/utils/mailto.ts` — `CONTACT_EMAIL` and `openMailto(subject, body)`.
- `src/pages/Index.tsx` — booking enquiry form.
- `src/components/ContactForm.tsx` — contact form.

## Changing the destination

Edit `CONTACT_EMAIL` in `src/utils/mailto.ts`. Nothing else needs to change;
no API keys, activation links or backend are involved.

## Testing

Submit either form locally (`npm run dev`) and check that the mail app opens with a
pre-filled draft to thereelface@gmail.com. On machines without a mail app, verify the
status line shows the address and WhatsApp fallback instead.
