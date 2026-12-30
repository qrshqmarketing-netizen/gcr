'use client';

import Anchor from '@/components/Anchor';
import { useState } from 'react';
import { BUSINESS } from '@/data/site';
import { MAIL_CC, MAIL_TO } from '@/lib/mailRequest';

// Shown once a form has opened the visitor's email app: nothing is sent until they press Send there, so it never says "sent"
export default function MailNext({ mail }) {
  const [copied, setCopied] = useState(false);
  const copy = () => navigator.clipboard?.writeText(mail.text).then(() => setCopied(true), () => {});
  return (
    <>
      <p>Your email app should open with your request filled in. <strong>Press Send there and it will reach us.</strong></p>
      <p className="mail-next">
        <a className="btn btn-dark" href={mail.href}>Open the email</a>
        <button type="button" className="mail-copy" onClick={copy}>{copied ? 'Copied' : 'Copy my request'}</button>
      </p>
      <p>No email app? Copy your request and send it to {MAIL_TO}, with a copy to {MAIL_CC}, or call us at <Anchor href={BUSINESS.tel}>{BUSINESS.phone}</Anchor>.</p>
    </>
  );
}
