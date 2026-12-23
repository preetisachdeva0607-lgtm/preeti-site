import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/data/content";

export const metadata: Metadata = {
  title: "Class 5 & 6 Learning Materials | Student Success Academy",
  description: "Class 5 and 6 chapter notes and tests from Student Success Academy. ₹199 per subject. Order through WhatsApp; materials are shared after payment verification.",
};

const packs = [
  {
    grade: 5,
    subject: "Science",
    title: "Class 5 Science Learning Pack",
    chapters: "10 chapters",
    notes: "Four large-print notes pages per chapter",
    tests: "Two writing-space test pages per chapter",
    reference: "NCERT Our Wondrous World (integrated Science/EVS)",
  },
  {
    grade: 5,
    subject: "Maths",
    title: "Class 5 Maths Learning Pack",
    chapters: "15 chapters",
    notes: "Four large-print notes pages per chapter",
    tests: "Two writing-space test pages per chapter",
    reference: "NCERT Math Mela",
  },
  {
    grade: 6,
    subject: "Science",
    title: "Class 6 Science Learning Pack",
    chapters: "12 chapters",
    notes: "Four large-print notes pages per chapter",
    tests: "Two writing-space test pages per chapter",
    reference: "NCERT Curiosity",
  },
  {
    grade: 6,
    subject: "Maths",
    title: "Class 6 Maths Learning Pack",
    chapters: "10 chapters",
    notes: "Four large-print notes pages per chapter",
    tests: "Two writing-space test pages per chapter",
    reference: "NCERT Ganita Prakash",
  },
  {
    grade: 6,
    subject: "Social Science",
    title: "Class 6 Social Science Learning Pack",
    chapters: "14 chapters",
    notes: "Four large-print notes pages per chapter",
    tests: "Two writing-space test pages per chapter",
    reference: "NCERT Exploring Society: India and Beyond",
  },
];

function whatsappLink(grade: number, subject: string, screenshot = false) {
  const message = screenshot
    ? `Hi Preeti, I paid ₹199 for the Class ${grade} ${subject} Learning Pack. I'm attaching my payment screenshot and transaction/reference ID. Please verify and send the student notes and tests.`
    : `Hi Preeti, I'd like the Class ${grade} ${subject} Learning Pack (₹199). Please share the payment details. I will send the payment screenshot and transaction/reference ID here for verification.`;
  return `${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export default function LMSPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-slate-50">
        <section className="hero-gradient px-4 pb-16 pt-32 text-white sm:pb-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-coral-300">Student Success Academy LMS</p>
            <p className="mt-4 inline-block rounded-xl bg-white/15 px-4 py-3 text-base font-medium text-white">Learning materials for enrolled Student Success Academy students. New parents: <a href={`${siteConfig.whatsapp}?text=${encodeURIComponent("Hello, I would like to join a batch at Student Success Academy and get LMS access. My child's age/class is ___.")}`} target="_blank" rel="noopener noreferrer" className="font-bold underline">message us on WhatsApp</a> to join a batch and get access.</p>
            <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-poppins)] text-4xl font-bold sm:text-5xl">Class 5 &amp; 6 learning materials</h1>
            <p className="mt-5 max-w-3xl text-lg text-navy-100">Chapter-wise notes and printable tests for learning at home or alongside live classes.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#class-5" className="rounded-full bg-white px-5 py-3 font-semibold text-navy-900 hover:bg-navy-50">View Class 5 packs</a>
              <a href="#class-6" className="rounded-full border border-white px-5 py-3 font-semibold text-white hover:bg-white/10">View Class 6 packs</a>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16" aria-label="Available learning packs">
          {[5, 6].map((grade) => (
            <div key={grade} id={`class-${grade}`} className="mb-12 scroll-mt-28 last:mb-0">
              <h2 className="mb-5 font-[family-name:var(--font-poppins)] text-2xl font-bold text-navy-900">Class {grade}</h2>
              <div className="grid gap-6 md:grid-cols-2">
              {packs.filter((pack) => pack.grade === grade).map((pack) => (
              <article key={`${pack.grade}-${pack.subject}`} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-coral-600">Class {pack.grade} · {pack.subject}</p>
                    <h2 className="mt-2 font-[family-name:var(--font-poppins)] text-2xl font-bold text-navy-900">{pack.title}</h2>
                  </div>
                  <span className="shrink-0 rounded-full bg-coral-50 px-4 py-2 text-xl font-bold text-coral-700">₹199</span>
                </div>
                <p className="mt-3 text-sm text-slate-500">{pack.reference} · {pack.chapters}</p>
                <ul className="mt-6 flex-1 space-y-3 text-slate-700">
                  <li>✓ {pack.notes}</li>
                  <li>✓ {pack.tests}</li>
                  <li>✓ Printable PDFs, delivered after payment verification</li>
                </ul>
                <p className="mt-6 text-sm text-slate-600">₹199 is for this subject&apos;s student notes and tests. The teacher answer key is not included.</p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <a href={whatsappLink(pack.grade, pack.subject)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-green-600 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-green-700">Get payment details on WhatsApp</a>
                  <a href={whatsappLink(pack.grade, pack.subject, true)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-green-700 px-5 py-3 text-center text-sm font-semibold text-green-800 hover:bg-green-50">Send payment screenshot</a>
                </div>
              </article>
              ))}
              </div>
            </div>
          ))}
          <div className="mt-10 rounded-2xl bg-navy-50 p-6 text-slate-700 sm:p-8">
            <h2 className="font-[family-name:var(--font-poppins)] text-xl font-bold text-navy-900">How access works</h2>
            <ol className="mt-4 list-inside list-decimal space-y-2">
              <li>Choose your class and subject, then request payment details on WhatsApp.</li>
              <li>Pay ₹199 for each chosen subject, then send the payment screenshot and transaction/reference ID in that chat.</li>
              <li>After the payment is verified, Student Success Academy sends the student notes and tests privately. There is no instant download before verification.</li>
            </ol>
            <p className="mt-4 text-sm">A screenshot alone does not confirm payment; access is provided only after the transaction is checked.</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
