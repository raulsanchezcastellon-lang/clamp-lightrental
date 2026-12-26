export default function CookiePolicy() {
  return (
    <main className="w-full max-w-3xl mx-auto flex-1 px-6 pb-16 pt-28 text-sm leading-relaxed sm:pt-32">
      <h1 className="text-3xl font-bold mb-8">Cookie Policy</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">1. What are cookies?</h2>
        <p>Cookies are small text files stored on your device when you visit a website. They let the site remember information about your visit, such as your preferred language and other settings, which makes browsing easier.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">2. What this website uses</h2>
        <p>This website <strong>only uses technical cookies and local storage</strong> that are essential for it to work (for example, to remember your order cart). Because they are strictly necessary, they do not require consent.</p>
        <p className="mt-3">We do not use advertising, tracking or third-party cookies.</p>

        <h3 className="font-semibold mt-4 mb-2">Cookie-free visit statistics</h3>
        <p>To know how many people visit the site and how it performs, we use Vercel Web Analytics and Vercel Speed Insights. These tools do not set cookies or store anything on your device, and they only produce aggregated, anonymous statistics (pages visited, country, device type) that cannot identify anyone.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">3. Cookies and storage we use</h2>
        <div className="overflow-x-auto mt-2">
          <table className="w-full border-collapse text-xs">
            <thead>
              <tr className="bg-white/10">
                <th className="border border-gray-300 px-3 py-2 text-left">Name</th>
                <th className="border border-gray-300 px-3 py-2 text-left">Type</th>
                <th className="border border-gray-300 px-3 py-2 text-left">Purpose</th>
                <th className="border border-gray-300 px-3 py-2 text-left">Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-gray-300 px-3 py-2">auth-token</td>
                <td className="border border-gray-300 px-3 py-2">Technical cookie</td>
                <td className="border border-gray-300 px-3 py-2">Keeps the admin panel session open (CLAMP staff only; visitors never receive it)</td>
                <td className="border border-gray-300 px-3 py-2">7 days</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2">clamp-cart</td>
                <td className="border border-gray-300 px-3 py-2">Technical local storage</td>
                <td className="border border-gray-300 px-3 py-2">Saves the items added to the order cart</td>
                <td className="border border-gray-300 px-3 py-2">Until the cart is emptied or browser data is cleared</td>
              </tr>
              <tr>
                <td className="border border-gray-300 px-3 py-2">clamp-lang-suggestion-dismissed</td>
                <td className="border border-gray-300 px-3 py-2">Technical local storage</td>
                <td className="border border-gray-300 px-3 py-2">Remembers that you closed the notice offering the site in another language</td>
                <td className="border border-gray-300 px-3 py-2">Until browser data is cleared</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">4. How to manage cookies</h2>
        <p>You can set your browser to accept, block or delete cookies. Here are the instructions for the most common browsers:</p>
        <ul className="mt-2 space-y-1 list-disc list-inside">
          <li><a href="https://support.google.com/chrome/answer/95647?hl=en" target="_blank" rel="noopener noreferrer" className="underline">Google Chrome</a></li>
          <li><a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop" target="_blank" rel="noopener noreferrer" className="underline">Mozilla Firefox</a></li>
          <li><a href="https://support.apple.com/en-gb/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="underline">Safari</a></li>
          <li><a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="underline">Microsoft Edge</a></li>
        </ul>
        <p className="mt-3">Please note that disabling some cookies may affect how the website works.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">5. Updates</h2>
        <p>CLAMP RENTAL SL may change this Cookie Policy to reflect new legal requirements or changes to the services offered. We recommend checking this page from time to time.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">6. Contact</h2>
        <p>For any question about our use of cookies, contact us at <strong>raul@clamp-lightrental.com</strong>.</p>
      </section>

      <p className="mt-10">This is a translation for convenience. In the event of any discrepancy, the Spanish version (<a href="/cookies" hrefLang="es" className="underline">Política de Cookies</a>) prevails.</p>
      <p className="text-gray-500 mt-4">Last updated: December 2026</p>
    </main>
  );
}
