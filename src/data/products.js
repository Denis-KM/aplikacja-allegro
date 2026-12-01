// Lista produktów używana w całej aplikacji
export const products = [
  { id: 1, name: "Smartfon Galaxy S24 128 GB", price: 3299, category: "Elektronika", emoji: "📱", smart: true,
    description: "Wydajny smartfon z jasnym ekranem AMOLED 6,2\", aparatem 50 Mpix i szybkim ładowaniem. Gwarancja 24 miesiące." },
  { id: 2, name: "Laptop UltraBook 15\" 16 GB RAM", price: 3899, category: "Elektronika", emoji: "💻", smart: true,
    description: "Lekki laptop do nauki i pracy. Procesor 8-rdzeniowy, dysk SSD 512 GB, bateria na cały dzień." },
  { id: 3, name: "Słuchawki bezprzewodowe z ANC", price: 449.99, category: "Elektronika", emoji: "🎧", smart: false,
    description: "Słuchawki nauszne z aktywną redukcją hałasu, do 30 godzin pracy na jednym ładowaniu." },
  { id: 4, name: "Kurtka zimowa męska", price: 289, category: "Moda", emoji: "🧥", smart: true,
    description: "Ciepła, wiatroszczelna kurtka z kapturem. Wypełnienie syntetyczne, dostępna w rozmiarach S–XXL." },
  { id: 5, name: "Buty sportowe do biegania", price: 349.9, category: "Moda", emoji: "👟", smart: false,
    description: "Lekkie buty z amortyzacją i oddychającą siateczką. Dobre na asfalt i leśne ścieżki." },
  { id: 6, name: "Plecak miejski 25 l", price: 129, category: "Moda", emoji: "🎒", smart: true,
    description: "Wodoodporny plecak z kieszenią na laptopa 15\" i portem USB do ładowania telefonu." },
  { id: 7, name: "Ekspres do kawy ciśnieniowy", price: 999, category: "Dom i ogród", emoji: "☕", smart: true,
    description: "Ekspres z ciśnieniem 15 bar i spieniaczem do mleka. Łatwy w czyszczeniu, zbiornik 1,5 l." },
  { id: 8, name: "Lampa biurkowa LED", price: 79.99, category: "Dom i ogród", emoji: "💡", smart: false,
    description: "Regulowana lampa z trzema trybami barwy światła i ściemniaczem. Idealna do biurka ucznia." },
  { id: 9, name: "Zestaw garnków 6 elementów", price: 359, category: "Dom i ogród", emoji: "🍳", smart: false,
    description: "Garnki ze stali nierdzewnej ze szklanymi pokrywkami. Odpowiednie na każdy rodzaj kuchenki." },
  { id: 10, name: "Rower górski MTB 29\"", price: 2199, category: "Sport", emoji: "🚲", smart: true,
    description: "Aluminiowa rama, 21 przełożeń, hamulce tarczowe i amortyzowany widelec." },
  { id: 11, name: "Piłka nożna rozmiar 5", price: 59.99, category: "Sport", emoji: "⚽", smart: true,
    description: "Wytrzymała piłka treningowa, odporna na wilgoć. Rozmiar 5, do gry na trawie i sztucznej nawierzchni." },
  { id: 12, name: "Mata do jogi 6 mm", price: 69, category: "Sport", emoji: "🧘", smart: false,
    description: "Antypoślizgowa mata z pianki, wraz z paskiem do przenoszenia. Wymiary 183 x 61 cm." },
];

export function formatPrice(price) {
  return price.toFixed(2).replace(".", ",") + " zł";
}
