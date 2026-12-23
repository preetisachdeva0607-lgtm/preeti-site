"use client";

import { motion } from "framer-motion";
import { siteConfig, waLink, waMessages } from "@/data/content";

export default function AcademicCoaching() {
  return (
    <section id="academic-coaching" className="section-padding" style={{ background: "linear-gradient(135deg, #FFF7ED 0%, #F0FDFA 55%, #EFF6FF 100%)" }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-coral-500">
            Academic Coaching
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 font-[family-name:var(--font-poppins)]">
            📚 Academic Coaching for Classes 1 to 8
          </h2>
          <p className="mt-4 text-lg text-slate-600">As per the CBSE curriculum, online and offline</p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 1, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-6 shadow-lg"
          >
            <h3 className="text-xl font-bold text-slate-900 mb-4">Course Highlights</h3>
            <ul className="space-y-3 text-slate-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Classes 1 to 5: all subjects</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Classes 6 to 8: Maths, Science, English and Social Science</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Taught as per the CBSE curriculum</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Online classes from anywhere</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span>Offline classes at {siteConfig.address}</span>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">Classes 1–8</span>
              <span className="bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm font-semibold">CBSE</span>
              <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-semibold">Online &amp; Offline</span>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">Mon–Sat</span>
              <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm font-semibold">Max 6 students per batch</span>
            </div>
            <div className="mt-5 rounded-xl bg-green-50 border border-green-200 p-4">
              <p className="font-bold text-green-800">🎉 Admissions open: join any time</p>
              <p className="text-sm text-slate-600 mt-1">Limited seats (maximum 6 per batch). Message us to check availability for your child&apos;s class.</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 1, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-br from-orange-50 to-teal-50 rounded-2xl p-6 shadow-lg flex flex-col justify-center"
          >
            <h3 className="text-xl font-bold text-teal-700 mb-4">📅 Subjects &amp; Batch Schedule</h3>
            <div className="space-y-4">
              <div className="bg-white/70 rounded-xl p-4">
                <p className="text-lg font-bold text-slate-900">Classes 1 to 5</p>
                <p className="text-sm text-slate-600 mt-1">Subjects: All subjects</p>
                <p className="text-xl font-bold text-orange-600 mt-1">4:00 PM – 5:00 PM IST</p>
                <p className="text-lg font-bold text-teal-800 mt-1">₹4,000 per month <span className="text-sm font-medium text-slate-600">(6 days a week)</span></p>
              </div>
              <div className="bg-white/70 rounded-xl p-4">
                <p className="text-lg font-bold text-slate-900">Classes 6 to 8</p>
                <p className="text-sm text-slate-600 mt-1">Subjects: Maths, Science, English, Social Science</p>
                <p className="text-xl font-bold text-orange-600 mt-1">7:00 PM – 8:00 PM IST</p>
                <p className="text-lg font-bold text-teal-800 mt-1">₹7,000 per month <span className="text-sm font-medium text-slate-600">(6 days a week)</span></p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Class Days</p>
                <p className="text-2xl font-bold text-teal-800">Monday to Saturday</p>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-teal-200 flex flex-wrap gap-3">
              <a
                href={waLink(waMessages.coachingSeats)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors"
              >
                💬 Check Seats for My Child&apos;s Class on WhatsApp
              </a>
              <a href="#enquiry" className="inline-flex items-center border-2 border-green-600 text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-green-50 transition-colors">
                Send an Enquiry
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
