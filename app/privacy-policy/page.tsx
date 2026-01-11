"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function PrivacyPolicy() {
  useEffect(() => {
    // Scroll to top on page load
    window.scrollTo(0, 0);

    // Update document title
    document.title = "SimplyLead CRM - Privacy Policy";
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-blue-100 text-blue-800 text-sm font-medium mb-6">
            Privacy Policy
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your data stays on your device. No servers, no tracking, no cloud.
          </p>
        </div>

        {/* Main Content */}
        <div className="prose prose-lg max-w-none">
          {/* Effective Date */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-12">
            <p className="text-sm text-gray-500 uppercase tracking-wide font-semibold mb-2">
              Effective Date
            </p>
            <p className="text-2xl font-bold text-gray-900">January 12, 2026</p>
            <p className="text-lg text-gray-600 mt-2">
              Last Updated: January 12, 2026
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Introduction
            </h2>
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border-l-4 border-blue-500">
              <p className="text-xl mb-4">
                SimplyLead CRM ("SimplyLead", "we", "us", or "our") is committed
                to protecting your privacy. This Privacy Policy explains how we
                collect, use, disclose, and safeguard your information when you
                use our mobile application ("App") available on Google Play
                Store.
              </p>
              <p className="text-xl mb-4">
                By using SimplyLead, you consent to the practices described in
                this Privacy Policy. If you do not agree with these terms,
                please do not use the App.
              </p>
              <blockquote className="text-2xl font-semibold italic text-gray-900 border-l-4 border-indigo-500 pl-6 py-4 bg-white rounded-r-lg">
                SimplyLead is designed as an <strong>offline-first CRM</strong>{" "}
                that stores all data locally on your device. We{" "}
                <strong>do not collect, store, or transmit</strong>
                any user data to our servers.
              </blockquote>
            </div>
          </section>

          {/* Information We Collect */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              1. Information We Collect
            </h2>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  1.1 Information You Provide
                </h3>
                <ul className="space-y-3 text-lg text-gray-700">
                  <li>
                    <strong>Lead Information:</strong> Names, phone numbers,
                    emails, companies, notes, and other contact details you
                    manually enter.
                  </li>
                  <li>
                    <strong>Activity Data:</strong> Call logs, follow-up
                    reminders, notes, and pipeline stages you create.
                  </li>
                  <li>
                    <strong>Settings:</strong> App preferences (theme,
                    notifications, date format, currency).
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  1.3 Information We Do NOT Collect
                </h3>
                <ul className="space-y-3 text-lg text-gray-700">
                  <li>
                    ❌ No personal identifiable information (PII) sent to
                    servers
                  </li>
                  <li>❌ No location data</li>
                  <li>❌ No contacts sync (unless you manually import)</li>
                  <li>❌ No call recording</li>
                  <li>❌ No cloud backups</li>
                </ul>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-emerald-900 mb-4">
                ✅{" "}
                <strong>
                  1.2 Automatically Collected Information (Anonymized)
                </strong>
              </h3>
              <ul className="space-y-2 text-lg text-emerald-800">
                <li>
                  • Device Information: Android version, device model, screen
                  resolution, language settings
                </li>
                <li>
                  • App Usage Data: Crash reports, feature usage analytics
                  (anonymized)
                </li>
                <li>
                  • Analytics: Number of leads added, calls logged, sessions
                  (aggregated)
                </li>
              </ul>
            </div>
          </section>

          {/* Data Storage and Security */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              2. Data Storage and Security
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  2.1 Local Storage Only
                </h3>
                <p className="text-xl text-gray-700 mb-4">
                  All lead data stored in{" "}
                  <strong>encrypted local database</strong> on your device.
                </p>
                <ul className="text-lg text-gray-700 space-y-2">
                  <li>
                    • Uses Android&apos;s Room database with SQLCipher
                    encryption
                  </li>
                  <li>• Data accessible only by SimplyLead app</li>
                  <li>
                    • <strong>No cloud storage or servers</strong>
                  </li>
                </ul>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  2.2 Security Measures
                </h3>
                <ul className="text-lg text-gray-700 space-y-2">
                  <li>• Data encrypted at rest (device encryption)</li>
                  <li>• App sandboxed by Android security model</li>
                  <li>• No network permissions unless explicitly requested</li>
                  <li>• Regular security audits and updates</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Permissions Table */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              3. Permissions Requested
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-200 rounded-2xl shadow-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Permission
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Purpose
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Optional?
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      READ_PHONE_STATE
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      Detect call state (outgoing calls)
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                      Required
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      READ_CALL_LOG
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      Log call details (if default dialer)
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                      Optional
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      READ_CONTACTS
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      Import contacts (user-initiated)
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                      Optional
                    </td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      WRITE_CALENDAR
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      Add reminders to device calendar
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                      Optional
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-6 text-lg text-gray-600">
              All permissions are clearly explained in-app before requesting.
            </p>
          </section>

          {/* Third-Party Services */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              4. Third-Party Services
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 border-l-4 border-orange-400">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  4.1 Firebase (Google)
                </h3>
                <ul className="space-y-2 text-lg text-gray-700 mb-4">
                  <li>
                    • <strong>Analytics:</strong> Aggregated usage data (no PII)
                  </li>
                  <li>
                    • <strong>Crashlytics:</strong> Crash reports (device info
                    only, no user data)
                  </li>
                  <li>
                    • <strong>Data transmitted:</strong> Anonymized events
                    (e.g., "lead_added", "call_logged")
                  </li>
                </ul>
                <p className="text-lg font-semibold text-orange-800">
                  ✅ Complies with Google Play policies
                </p>
              </div>
              <div className="bg-emerald-50 rounded-2xl p-8 border-l-4 border-emerald-400">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  4.2 No Advertising
                </h3>
                <p className="text-xl text-gray-700">
                  SimplyLead is <strong>ad-free</strong>. No ad networks, no
                  tracking pixels.
                </p>
              </div>
            </div>
          </section>

          {/* Data Rights */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              5. Your Data Rights
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Full Control
                </h3>
                <ul className="space-y-3 text-lg text-gray-700">
                  <li>
                    <strong>Access:</strong> View all your data within the app
                  </li>
                  <li>
                    <strong>Delete:</strong> Delete individual leads or clear
                    all data
                  </li>
                  <li>
                    <strong>Portability:</strong> Export all data as CSV
                  </li>
                  <li>
                    <strong>Correction:</strong> Edit lead details anytime
                  </li>
                </ul>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8">
                <blockquote className="text-2xl font-semibold text-gray-900 italic">
                  Since data is stored <strong>locally on your device</strong>,
                  you have full control.
                </blockquote>
              </div>
            </div>
          </section>

          {/* Google Play Compliance */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              6. Google Play Compliance Statement
            </h2>
            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl p-8">
              <p className="text-xl mb-6">
                SimplyLead complies with{" "}
                <strong>Google Play Data Safety</strong> requirements:
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Data Collected
                  </h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Personal info: ❌ No</li>
                    <li>• App activity: ✅ Aggregated (anonymized)</li>
                    <li>• Contacts: ❌ No</li>
                    <li>• Call history: ❌ No</li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Data Used For
                  </h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• App functionality (local)</li>
                    <li>• Analytics (anonymized)</li>
                    <li>
                      • <strong>No advertising</strong>
                    </li>
                  </ul>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border">
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Permissions
                  </h4>
                  <ul className="space-y-1 text-sm text-gray-700">
                    <li>• Clearly explained in-app</li>
                    <li>• No unnecessary permissions</li>
                    <li>• User can revoke anytime</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="mb-20 text-center">
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Questions?
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                We&apos;re here to help. Contact us anytime.
              </p>
              <div className="grid md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="font-semibold text-gray-900 mb-2">Email</h4>
                  <p className="text-lg">
                    <a
                      href="mailto:privacy@simplylead.app"
                      className="text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      contact@travancode.com
                    </a>
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="font-semibold text-gray-900 mb-2">Website</h4>
                  <p className="text-lg">
                    <a
                      href="/privacy"
                      className="text-blue-600 hover:text-blue-700 font-semibold"
                    >
                      simplylead.travancode.com
                    </a>
                  </p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <h4 className="font-semibold text-gray-900 mb-2">Support</h4>
                  <p className="text-lg">In-app feedback form</p>
                </div>
              </div>
            </div>
          </section>

          {/* Footer Banner */}
          <div className="text-center py-12 border-t border-gray-200">
            <p className="text-lg text-gray-600 mb-4">
              SimplyLead CRM is developed by Travancode Software Tech Pvt Ltd,
              based in India.
            </p>
            <p className="text-sm text-gray-500">
              © 2026 SimplyLead. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
