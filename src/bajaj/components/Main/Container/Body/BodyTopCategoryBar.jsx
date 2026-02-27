const categories = [
  { icon: "🏷️", name: "Hot Deals" },
  { icon: "💻", name: "Electronics On EMI" },
  { icon: "💰", name: "Personal Loan" },
  { icon: "📱", name: "Mobiles on EMI" },
  { icon: "🥇", name: "Gold Loan" },
  { icon: "🛵", name: "Two Wheeler" },
  { icon: "🏠", name: "Home Loan" },
  { icon: "📊", name: "ULIP Plan" },
  { icon: "💼", name: "Business Loan" },
  { icon: "📈", name: "Share Market" },
  { icon: "📋", name: "LAS ALL" },
  { icon: "❤️", name: "HealthCover on EMI" },
  { icon: "👨‍⚕️", name: "Doctor World" },
  { icon: "🛋️", name: "Lifestyle On EMI" },
  { icon: "💳", name: "Loans" },
  { icon: "🚗", name: "Auto world" },
]

export default function BodyTopCategoryBar() {
  return (
    <div className="category-bar">
      {categories.map((cat, index) => (
        <div className="category-item" key={index}>
          <div className="category-icon">{cat.icon}</div>
          <span className="category-name">{cat.name}</span>
        </div>
      ))}
    </div>
  )
}