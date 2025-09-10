export default function PromoCard() {
  return (
    <div className="p-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl shadow flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-bold">Upgrade to PRO</h2>
        <p className="text-sm mt-1">Get more features and premium support.</p>
      </div>
      <button className="mt-4 bg-white text-blue-600 font-bold px-3 py-2 rounded-lg">
        Upgrade Now
      </button>
    </div>
  );
}
