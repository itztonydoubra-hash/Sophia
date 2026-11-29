export default function CookiePolicyPage() {
  return (
    <main className="page-enter">
      <section className="navy-gradient py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-navy pointer-events-none" aria-hidden="true"/>
        <div className="wrap relative z-10 text-center">
          <h1 className="display-lg text-white mb-5">Cookie Policy</h1>
          <p className="text-white/65 text-lg max-w-xl mx-auto">
            How Blue Raven Dental and Facial Cosmetics uses cookies and similar technologies on this website.
          </p>
        </div>
      </section>

      {/* Legal disclaimer */}
      <div className="bg-amber-50 border-b border-amber-100 py-4">
        <div className="wrap">
          <p className="text-amber-800 text-sm">
            <strong>⚠️ Placeholder:</strong> This Cookie Policy is a template. Review and update it with the actual cookies used on this site before launch. A cookie audit tool should be used to identify all cookies set by the site and third-party scripts.
          </p>
        </div>
      </div>

      <section className="section bg-white">
        <div className="wrap">
          <div className="max-w-3xl mx-auto space-y-10">

            {/* What Are Cookies */}
            <div>
              <h2 className="font-bold text-navy-800 text-xl mb-4">1. What Are Cookies?</h2>
              <p className="text-slate-dark text-sm leading-relaxed mb-3">
                Cookies are small text files that are placed on your device when you visit a website. They are widely used to make websites work more efficiently and to provide information to website owners. Cookies are not harmful and do not contain personal information such as your name or bank details.
              </p>
              <p className="text-slate-dark text-sm leading-relaxed">
                Similar technologies such as web beacons, pixels and local storage may also be used for the same purposes described in this policy.
              </p>
            </div>
            <div className="border-b border-slate-100"/>

            {/* How We Use Cookies */}
            <div>
              <h2 className="font-bold text-navy-800 text-xl mb-4">2. How We Use Cookies</h2>
              <p className="text-slate-dark text-sm leading-relaxed mb-3">
                We use cookies to:
              </p>
              <ul className="space-y-2 text-slate-dark text-sm">
                {[
                  'Ensure the website functions correctly (strictly necessary cookies)',
                  'Remember your preferences and settings',
                  'Understand how visitors use our website (analytics)',
                  'Improve our website content and user experience',
                  '[PLACEHOLDER: Confirm whether any marketing/advertising cookies are used]',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-sky-base shrink-0 mt-0.5">•</span> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-b border-slate-100"/>

            {/* Types of Cookies */}
            <div>
              <h2 className="font-bold text-navy-800 text-xl mb-4">3. Types of Cookies We Use</h2>
              <p className="text-slate-dark text-sm leading-relaxed mb-5">
                The table below describes the categories of cookies that may be used on this website:
              </p>
              <div className="overflow-hidden rounded-2xl border border-slate-100">
                <table className="w-full" aria-label="Cookie types">
                  <thead>
                    <tr className="bg-navy-800 text-white">
                      <th className="text-left px-5 py-3 text-sm font-semibold">Category</th>
                      <th className="text-left px-5 py-3 text-sm font-semibold">Purpose</th>
                      <th className="text-left px-5 py-3 text-sm font-semibold">Consent Required</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      {
                        cat: 'Strictly Necessary',
                        purpose: 'Essential for the website to function. These cannot be disabled. They include session cookies that expire when you close your browser.',
                        consent: 'No',
                      },
                      {
                        cat: 'Analytics',
                        purpose: 'Help us understand how visitors interact with the website (e.g. pages visited, time spent). [PLACEHOLDER: Confirm analytics provider, e.g. Google Analytics, and update.]',
                        consent: 'Yes',
                      },
                      {
                        cat: 'Functional',
                        purpose: 'Remember your preferences (e.g. language, region, cookie consent preferences) to provide a more personalised experience.',
                        consent: 'Yes',
                      },
                      {
                        cat: 'Marketing',
                        purpose: '[PLACEHOLDER: Confirm whether marketing/advertising cookies are used. If not, state "We do not use marketing cookies."]',
                        consent: 'Yes',
                      },
                    ].map((row, i) => (
                      <tr key={row.cat} className={`border-b border-slate-50 ${i % 2 === 0 ? 'bg-white' : 'bg-slate-subtle'}`}>
                        <td className="px-5 py-4 text-navy-800 font-semibold text-sm align-top">{row.cat}</td>
                        <td className="px-5 py-4 text-slate-dark text-xs leading-relaxed align-top">{row.purpose}</td>
                        <td className="px-5 py-4 align-top">
                          <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${row.consent === 'No' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                            {row.consent}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="border-b border-slate-100"/>

            {/* Third-Party Cookies */}
            <div>
              <h2 className="font-bold text-navy-800 text-xl mb-4">4. Third-Party Cookies</h2>
              <p className="text-slate-dark text-sm leading-relaxed mb-3">
                Some cookies on this website may be set by third-party services. These include:
              </p>
              <ul className="space-y-2 text-slate-dark text-sm mb-4">
                {[
                  '[PLACEHOLDER: Google Analytics — usage analytics. See Google Privacy Policy: policies.google.com/privacy]',
                  '[PLACEHOLDER: Google Maps — if embedded, Google may set cookies. See Google Privacy Policy.]',
                  '[PLACEHOLDER: List any other third-party scripts, fonts or services used on this site]',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-sky-base shrink-0 mt-0.5">•</span> {item}
                  </li>
                ))}
              </ul>
              <p className="text-slate-dark text-sm leading-relaxed">
                We do not control these third-party cookies. Please refer to the respective third-party privacy policies for more information.
              </p>
            </div>
            <div className="border-b border-slate-100"/>

            {/* Managing Cookies */}
            <div>
              <h2 className="font-bold text-navy-800 text-xl mb-4">5. Managing Cookies</h2>
              <p className="text-slate-dark text-sm leading-relaxed mb-3">
                You can control and manage cookies in several ways:
              </p>
              <ul className="space-y-2 text-slate-dark text-sm mb-4">
                {[
                  'Browser settings: Most browsers allow you to block or delete cookies. See your browser\'s help documentation for instructions.',
                  'Our cookie consent banner: When you first visit our site, you can accept or decline non-essential cookies via the banner.',
                  'Third-party opt-out tools: Visit youronlinechoices.com or networkadvertising.org for opt-out options for advertising cookies.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-sky-base shrink-0 mt-0.5">•</span> {item}
                  </li>
                ))}
              </ul>
              <p className="text-slate-dark text-sm leading-relaxed">
                Please note that disabling certain cookies may affect the functionality of this website. Strictly necessary cookies cannot be disabled as they are essential for the site to operate.
              </p>
            </div>
            <div className="border-b border-slate-100"/>

            {/* Cookie Consent */}
            <div>
              <h2 className="font-bold text-navy-800 text-xl mb-4">6. Cookie Consent</h2>
              <p className="text-slate-dark text-sm leading-relaxed mb-3">
                When you first visit our website, we ask for your consent to set non-essential cookies via a cookie banner. By clicking "Accept All" you consent to all categories of cookies. By clicking "Essential Only" you consent only to strictly necessary cookies.
              </p>
              <p className="text-slate-dark text-sm leading-relaxed mb-3">
                You can withdraw or change your consent at any time by clearing your cookies and revisiting the site, or by adjusting your browser settings.
              </p>
              <p className="text-slate-dark text-sm leading-relaxed">
                [PLACEHOLDER: Update this section once a cookie consent management platform (CMP) is implemented on the site.]
              </p>
            </div>
            <div className="border-b border-slate-100"/>

            {/* Contact */}
            <div>
              <h2 className="font-bold text-navy-800 text-xl mb-4">7. Contact Us</h2>
              <p className="text-slate-dark text-sm leading-relaxed">
                If you have any questions about our use of cookies, please contact us at <a href="/contact" className="text-sky-base hover:underline">blueravendental.co.uk/contact</a> or by post at Blue Raven Dental and Facial Cosmetics, 2-4 Halfway Road, Halfway, Minster on Sea, Sheerness, Kent, ME12 3AU.
              </p>
              <p className="text-slate-dark text-sm leading-relaxed mt-3">
                This Cookie Policy was last reviewed: [PLACEHOLDER: Insert review date before launch]
              </p>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
