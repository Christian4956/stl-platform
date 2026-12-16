// Trinkgeld-Button: verlinkt auf einen Zahlungslink (z.B. PayPal.me oder Stripe Payment Link).
// Der Link wird über NEXT_PUBLIC_TIP_URL gesetzt; ist er leer, wird nichts angezeigt.
export default function TipButton({ modelTitle }: { modelTitle: string }) {
  const tipUrl = process.env.NEXT_PUBLIC_TIP_URL
  if (!tipUrl) return null

  return (
    <a
      href={tipUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 block w-full text-center border-2 border-yellow-500 text-yellow-700 hover:bg-yellow-50 text-lg font-bold py-3 rounded-xl transition-colors"
      aria-label={`Trinkgeld für „${modelTitle}“ geben`}
    >
      ☕ Gefällt dir das Modell? 1 € Trinkgeld geben
    </a>
  )
}
