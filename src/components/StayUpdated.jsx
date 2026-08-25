'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function StayUpdated() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message);
    }
  };

  return (
    <motion.div
      className="mt-12 sm:mt-20 text-center py-10 sm:py-16 px-4 sm:px-8 bg-gradient-to-r from-primary/10 to-purple-500/10 dark:from-primaryDark/10 dark:to-cyan-400/10 rounded-2xl sm:rounded-3xl border border-primary/20 dark:border-primaryDark/20"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
        Stay Updated
      </h3>
      <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
        Get the latest articles and insights delivered straight to your inbox.
      </p>

      {status === 'success' ? (
        <p className="text-primary dark:text-primaryDark font-semibold text-sm sm:text-base">
          Thanks {form.name || ''}! You're all set — we'll be in touch.
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3 sm:gap-4 max-w-md mx-auto"
        >
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className="w-full px-5 sm:px-6 py-3 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primaryDark text-sm sm:text-base"
          />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            className="w-full px-5 sm:px-6 py-3 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primaryDark text-sm sm:text-base"
          />

          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Anything you'd like to add? (optional)"
            rows={3}
            className="w-full px-5 sm:px-6 py-3 rounded-2xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primaryDark text-sm sm:text-base resize-none"
          />

          <button
            type="submit"
            disabled={status === 'loading'}
            className="w-full sm:w-auto sm:mx-auto bg-primary hover:bg-primary/90 dark:bg-primaryDark dark:hover:bg-primaryDark/90 text-white dark:text-gray-900 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 text-sm sm:text-base whitespace-nowrap disabled:opacity-60 disabled:hover:scale-100"
          >
            {status === 'loading' ? 'Sending…' : 'Subscribe'}
          </button>

          {status === 'error' && (
            <p className="text-red-500 text-sm">{errorMsg}</p>
          )}
        </form>
      )}
    </motion.div>
  );
}