// English version of /aviso-legal. Keep both in sync when the legal data changes.
export default function LegalNotice() {
  return (
    <main className="w-full max-w-3xl mx-auto flex-1 px-6 pb-16 pt-28 text-sm leading-relaxed sm:pt-32">
      <h1 className="text-3xl font-bold mb-8">Legal Notice</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">1. Website owner</h2>
        <p>In accordance with article 10 of Spanish Law 34/2002 of 11 July on Information Society Services and Electronic Commerce (LSSI-CE), the owner of this website is:</p>
        <ul className="mt-3 space-y-1 list-none">
          <li><strong>Company name:</strong> CLAMP RENTAL SL</li>
          <li><strong>Tax ID (CIF):</strong> B24820193</li>
          <li><strong>Registered office:</strong> Avenida Maisonnave 41, 3ºB, 03003 Alicante, Spain</li>
          <li><strong>Registry details:</strong> Registered in the Commercial Registry of Alicante (Registro Mercantil de Alicante), sheet A-202634, 1st entry, dated 8 January 2026 (electronic folio)</li>
          <li><strong>Email:</strong> raul@clamp-lightrental.com</li>
          <li><strong>Phone:</strong> +34 681 878 782</li>
          <li><strong>Website:</strong> www.clamp-lightrental.com</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">2. Purpose and scope</h2>
        <p>This Legal Notice governs access to and use of the website www.clamp-lightrental.com, which is owned by CLAMP RENTAL SL. Accessing the website implies full and unreserved acceptance of these terms of use.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">3. Intellectual and industrial property</h2>
        <p>All content on the website, including text, photographs, graphics, images, icons, technology, software, links and other audiovisual or sound content, is the property of CLAMP RENTAL SL or of third parties who have authorised its use, and is protected by intellectual and industrial property rights.</p>
        <p className="mt-2">Reproduction, distribution, transformation or public communication of this content without the express authorisation of the owner is prohibited.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">4. Disclaimer</h2>
        <p>CLAMP RENTAL SL is not liable for any damage of any kind that may arise from access to or use of the website, or from the information it contains. The owner reserves the right to modify, suspend or remove the content of the website without prior notice.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">5. Third-party links</h2>
        <p>This website may contain links to third-party sites. CLAMP RENTAL SL accepts no responsibility for the content, information or services on those sites, which are provided for information only.</p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-3">6. Applicable law and jurisdiction</h2>
        <p>These terms are governed by Spanish law. Any dispute arising from access to or use of the website shall be submitted to the Courts and Tribunals of Alicante, with the parties expressly waiving any other jurisdiction that may apply.</p>
        <p className="mt-2">This English version is provided for convenience. In the event of any discrepancy, the Spanish version (<a href="/aviso-legal" hrefLang="es" className="underline">Aviso Legal</a>) prevails.</p>
      </section>

      <p className="text-gray-500 mt-10">Last updated: December 2026</p>
    </main>
  );
}
