'use client';

import Link from "next/link";
import { useState } from "react";

export default function ApplyPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", amount: "", purpose: "", repaymentDate: "" });
  const [error, setError] = useState("");

  function update(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.amount || !form.purpose || !form.repaymentDate) {
      setError("Please complete all fields before submitting.");
      return;
    }
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="apply-page">
      <header className="site-header apply-header"><Link href="/" className="brand"><span className="brand-mark">P</span><span>PRIVATE <b>MONEY LENDER</b></span></Link><Link href="/" className="back-link">← Back to home</Link></header>
      <section className="apply-wrap">
        <div className="apply-intro"><div className="eyebrow"><span className="pulse"></span> ONLINE APPLICATION</div><h1>Let’s get<br/><em>started.</em></h1><p>Complete the form below with your basic details. All amounts are entered in US dollars (USD).</p><div className="apply-side-note"><span>01</span><div><b>Application form</b><small>Fill in each required field to submit.</small></div></div></div>
        <div className="form-panel">
          {submitted ? <div className="success-state"><div className="success-icon">✓</div><div className="eyebrow">FORM RECEIVED</div><h2>Application<br/><em>submitted.</em></h2><p>Your demo application has been submitted successfully on this page.</p><div className="receipt"><span>Applicant</span><b>{form.fullName}</b><span>Requested amount</span><b>${Number(form.amount).toLocaleString("en-US")} USD</b><span>Status</span><b className="status">Submitted — not approved</b></div><p className="small-print">This is a front-end demonstration only. Your information has not been sent to a server or saved in a database. No loan approval or payment is made.</p><Link href="/" className="button">Return to homepage <span>↗</span></Link></div> : <>
            <div className="form-heading"><div><span className="form-step">STEP 01 / 01</span><h2>Loan application</h2></div><span className="lock-icon">✳</span></div>
            <p className="form-subtitle">Please provide the information requested below.</p>
            <form onSubmit={submit}>
              <label>Full name <span>*</span><input name="fullName" value={form.fullName} onChange={update} placeholder="Enter your full name" required /></label>
              <label>Email address <span>*</span><input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label>
              <label>Loan amount (USD) <span>*</span><div className="amount-input"><b>$</b><input name="amount" type="number" min="1" step="0.01" value={form.amount} onChange={update} placeholder="Enter amount in USD" required /></div></label>
              <label>Purpose of loan <span>*</span><select name="purpose" value={form.purpose} onChange={update} required><option value="">Select a purpose</option><option>Personal expenses</option><option>Business</option><option>Education</option><option>Home improvement</option><option>Vehicle</option><option>Debt consolidation</option><option>Other</option></select></label>
              <label>Expected repayment date <span>*</span><input name="repaymentDate" type="date" value={form.repaymentDate} onChange={update} required /></label>
              {error && <p className="form-error">{error}</p>}
              <button className="button submit-button" type="submit">Submit application <span>↗</span></button>
              <p className="form-disclaimer">Demo only: submitting this form displays a confirmation on your screen. No personal information is transmitted or stored.</p>
            </form>
          </>}
        </div>
      </section>
      <footer className="apply-footer">© 2026 Private Money Lender · Front-end website demo</footer>
    </main>
  );
}
