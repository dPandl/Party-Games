import React from 'react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 animate-fade-in"
      aria-modal="true"
      role="dialog"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-2xl max-h-[90vh] flex flex-col border border-gray-700 animate-scale-in"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-3xl font-bold text-teal-400"><strong>Datenschutzerklärung</strong></h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-700 transition-colors" aria-label="Schließen">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <div className="text-gray-300 space-y-4 overflow-y-auto pr-2">
            <p className="text-sm text-gray-500">Stand: Mai 2024</p>
            
            <h3 className="text-xl font-bold text-teal-300 pt-2"><strong>1. Allgemeine Hinweise und Verantwortlicher</strong></h3>
            <p>Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen. Wir verarbeiten Ihre Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen (Datenschutz-Grundverordnung – DSGVO, Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz – TDDDG). In dieser Datenschutzerklärung informieren wir Sie über die wichtigsten Aspekte der Datenverarbeitung im Rahmen Ihrer Nutzung unserer Website.</p>

            <p><strong>Verantwortlicher im Sinne der DSGVO und des TDDDG ist:</strong></p>
            <p>Pascal Pander<br />Bahnhofstraße 39<br />78532 Tuttlingen</p>

            <h3 className="text-xl font-bold text-teal-300 pt-2"><strong>2. Hosting und Server-Logfiles</strong></h3>
            <p>Unsere Website wird über GitHub Pages gehostet. GitHub, Inc. ist der Betreiber dieser Hosting-Dienste.</p>
            <p>Bei jedem Zugriff auf unsere Website werden automatisch Informationen in sogenannten Server-Logfiles gespeichert, die Ihr Browser an uns übermittelt. Dies sind insbesondere:</p>
            <ul className="list-disc list-inside space-y-1 pl-4">
                <li>IP-Adresse des zugreifenden Rechners</li>
                <li>Datum und Uhrzeit des Zugriffs</li>
                <li>URL der besuchten Seite</li>
                <li>Menge der übertragenen Daten in Byte</li>
                <li>Information über die Quelle, über die Sie auf die Seite gelangt sind</li>
                <li>Angabe des Browsers und des Betriebssystems</li>
            </ul>
            <p>GitHub protokolliert Ihre IP-Adresse aus Sicherheitsgründen, unabhängig davon, ob Sie bei GitHub angemeldet sind oder nicht. Diese Daten werden ausschließlich zu Sicherheitszwecken von GitHub erhoben und gespeichert. Wir haben keinen direkten Zugriff auf diese Logfiles und werten diese nicht für eigene Zwecke aus. Eine Zusammenführung dieser Daten mit anderen Datenquellen wird von uns nicht vorgenommen.</p>
            <p>Die Rechtsgrundlage für die Speicherung dieser Daten durch GitHub ist das berechtigte Interesse an der Gewährleistung der Sicherheit und Funktionsfähigkeit der Website gem. Art. 6 Abs. 1 lit. f DSGVO und § 19 TDDDG.</p>

            <h3 className="text-xl font-bold text-teal-300 pt-2"><strong>3. SSL- bzw. TLS-Verschlüsselung</strong></h3>
            <p>Diese Website nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie z.B. Anfragen, die Sie an uns senden, eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt und an dem Schloss-Symbol in Ihrer Browserzeile.</p>
            <p>Wenn die SSL- bzw. TLS-Verschlüsselung aktiviert ist, können die Daten, die Sie an uns übermitteln, nicht von Dritten mitgelesen werden. Dies entspricht den Anforderungen des § 19 Abs. 4 TDDDG.</p>

            <h3 className="text-xl font-bold text-teal-300 pt-2"><strong>4. Cookies, Lokale Speicherung und Service Worker</strong></h3>
            <p>Unsere Website verwendet Cookies und ähnliche Technologien (wie den Local Storage des Browsers und Service Worker), um die Nutzung unserer Website zu ermöglichen und zu verbessern.</p>
            <p><strong>Einwilligungspflichtige Cookies und Technologien:</strong></p>
            <p>Wir verwenden Cookies und vergleichbare Technologien nur dann, wenn Sie dem über unser Cookie-Banner zugestimmt haben. Bei Zustimmung nutzen wir den <strong>Local Storage</strong> Ihres Browsers, um von Ihnen erstellte Spielsets zu speichern. Diese Daten bleiben lokal in Ihrem Browser gespeichert und werden nicht an unsere Server oder Dritte übertragen. Die Funktion zum Exportieren und Importieren von Spielsets als `.json`-Dateien ist ebenfalls eine lokale Browser-Funktion und erfordert keine Datenübertragung an uns. Ebenso wird bei Zustimmung ein <strong>Service Worker</strong> in Ihrem Browser installiert, um die Website offline-fähig zu machen. Ein Service Worker ist ein Skript, das im Hintergrund läuft und Netzwerk-Anfragen abfängt, um beispielsweise Inhalte aus einem Cache zu laden und so die Website auch ohne Internetverbindung verfügbar zu machen. Dabei werden keine personenbezogenen Daten an uns übertragen.</p>
            <p>Die Speicherung von Informationen in Ihrer Endeinrichtung bzw. der Zugriff auf solche Informationen erfolgt auf Grundlage Ihrer Einwilligung gem. § 25 Abs. 1 TDDDG und, soweit dabei personenbezogene Daten verarbeitet werden (z.B. IP-Adresse bei der Bereitstellung des Cookie-Banners), auf Basis von Art. 6 Abs. 1 lit. a DSGVO. Sie können Ihre Einwilligung jederzeit widerrufen, indem Sie Ihre Cookie-Einstellungen anpassen.</p>

            <h3 className="text-xl font-bold text-teal-300 pt-2"><strong>5. Kontaktformular (Google Forms)</strong></h3>
            <p>Auf unserer Website ist ein Feedback-Formular eingebettet, das über Google Forms bereitgestellt wird. Wenn Sie dieses Formular nutzen, werden die von Ihnen eingegebenen Daten nicht direkt von uns gespeichert.</p>
            <p>Da das Formular von Google Forms bereitgestellt wird, werden technische Daten, die bei der Nutzung des Formulars anfallen (z.B. Ihre IP-Adresse), von Google erfasst und verarbeitet. Wir haben keinen Einfluss darauf, welche Daten Google im Detail erhebt oder wie diese verarbeitet werden. Es werden im Formular selbst keine direkt personenbezogenen Daten wie Name oder E-Mail-Adresse abgefragt.</p>
            <p>Die Einbindung von Google Forms erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (unser berechtigtes Interesse an der Bereitstellung einer einfachen Feedback-Möglichkeit) und, soweit einwilligungspflichtige Technologien (z.B. Cookies von Google) zum Einsatz kommen, auf Grundlage Ihrer Einwilligung gemäß § 25 Abs. 1 TDDDG. Für weitere Informationen zur Datenverarbeitung durch Google beachten Sie bitte die Datenschutzerklärung von Google.</p>

            <h3 className="text-xl font-bold text-teal-300 pt-2"><strong>6. Externe Schriften und Dateien</strong></h3>
            <p>Alle auf unserer Website verwendeten Schriften und anderen Dateien werden direkt von unserem GitHub Pages Server geladen. Es findet <strong>kein Nachladen von externen Servern</strong> (z.B. Google Fonts) statt, wodurch keine Datenübertragung an Dritte durch die Einbindung von Schriften oder Dateien ausgelöst wird.</p>

            <h3 className="text-xl font-bold text-teal-300 pt-2"><strong>7. Links zu externen Websites</strong></h3>
            <p>Unsere Website enthält Links zu externen Websites Dritter, wie z.B. zu "https://party-games-store.by-dp.de". Für die Inhalte und Datenschutzpraktiken dieser externen Websites sind ausschließlich deren Betreiber verantwortlich. Diese Datenschutzerklärung gilt nicht für Websites Dritter. Wir bitten Sie, sich bei Besuch externer Websites über deren jeweilige Datenschutzerklärungen zu informieren.</p>

            <h3 className="text-xl font-bold text-teal-300 pt-2"><strong>8. Ihre Rechte als betroffene Person</strong></h3>
            <p>Nach der DSGVO stehen Ihnen bezüglich Ihrer personenbezogenen Daten die folgenden Rechte zu:</p>
            <ul className="list-disc list-inside space-y-2 pl-4">
                <li><strong>Recht auf Auskunft (Art. 15 DSGVO):</strong> Sie haben das Recht, Auskunft darüber zu verlangen, ob und welche personenbezogenen Daten über Sie verarbeitet werden.</li>
                <li><strong>Recht auf Berichtigung (Art. 16 DSGVO):</strong> Sie haben das Recht, die unverzügliche Berichtigung unrichtiger oder unvollständiger personenbezogener Daten zu verlangen.</li>
                <li><strong>Recht auf Löschung (Art. 17 DSGVO):</strong> Sie haben das Recht, die Löschung Ihrer bei uns gespeicherten personenbezogenen Daten zu verlangen, soweit die Verarbeitung nicht zur Ausübung des Rechts auf freie Meinungsäußerung und Information, zur Erfüllung einer rechtlichen Verpflichtung, aus Gründen des öffentlichen Interesses oder zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen erforderlich ist.</li>
                <li><strong>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO):</strong> Sie haben das Recht, die Einschränkung der Verarbeitung Ihrer personenbezogenen Daten zu verlangen, wenn die Richtigkeit der Daten bestritten wird, die Verarbeitung unrechtmäßig ist, Sie aber deren Löschung ablehnen und wir die Daten nicht mehr benötigen, Sie jedoch diese zur Geltendmachung, Ausübung oder Verteidigung von Rechtsansprüchen benötigen oder Sie Widerspruch gegen die Verarbeitung eingelegt haben.</li>
                <li><strong>Recht auf Datenübertragbarkeit (Art. 20 DSGVO):</strong> Sie haben das Recht, die personenbezogenen Daten, die Sie uns bereitgestellt haben, in einem strukturierten, gängigen und maschinenlesbaren Format zu erhalten oder die Übermittlung an einen anderen Verantwortlichen zu verlangen.</li>
                <li><strong>Recht auf Widerspruch (Art. 21 DSGVO):</strong> Sie haben das Recht, aus Gründen, die sich aus Ihrer besonderen Situation ergeben, jederzeit gegen die Verarbeitung Sie betreffender personenbezogener Daten, die aufgrund von Art. 6 Abs. 1 lit. e oder f DSGVO erfolgt, Widerspruch einzulegen.</li>
                <li><strong>Recht auf Widerruf der Einwilligung (Art. 7 Abs. 3 DSGVO):</strong> Wenn die Verarbeitung auf Ihrer Einwilligung beruht, haben Sie das Recht, Ihre Einwilligung jederzeit mit Wirkung für die Zukunft zu widerrufen. Die Rechtmäßigkeit der aufgrund der Einwilligung bis zum Widerruf erfolgten Verarbeitung bleibt davon unberührt.</li>
                <li><strong>Beschwerderecht bei der Aufsichtsbehörde (Art. 77 DSGVO):</strong> Sie haben das Recht, sich bei einer Aufsichtsbehörde zu beschweren, wenn Sie der Ansicht sind, dass die Verarbeitung der Sie betreffenden personenbezogenen Daten gegen die DSGVO verstößt. Die zuständige Aufsichtsbehörde für den Datenschutz in Baden-Württemberg ist der Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg.</li>
            </ul>
            <p>Wenn Sie eines dieser Rechte geltend machen möchten, wenden Sie sich bitte an den oben genannten Verantwortlichen.</p>
        </div>

        <div className="mt-6 flex-shrink-0">
          <button onClick={onClose} className="w-full bg-teal-600 text-white font-bold py-3 rounded-lg text-lg hover:bg-teal-500 transition-colors">
            Schließen
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.2s ease-out forwards; }
        @keyframes scale-in { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-scale-in { animation: scale-in 0.2s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default PrivacyPolicyModal;
