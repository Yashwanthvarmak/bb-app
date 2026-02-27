export default function HeaderBottom() {
  return (
    <div className="headerbottom">
      <div className="headerbottom-left">
        <span className="nav-menu">☰ Menu</span>
        <span>Loans ▾</span>
        <span>All on EMI ▾</span>
        <span>Bajaj Mall ▾</span>
        <span>Insta EMI Card ▾</span>
        <span>Investments ▾</span>
        <span>Insurance ▾</span>
        <span>Payments ▾</span>
        <span>Offers ▾</span>
        <span>Services ▾</span>
        <span>About Bajaj Finserv ▾</span>
      </div>
      <div className="headerbottom-right">
        <button className="btn-pay">💳 Pay EMIs</button>
        <button className="btn-dnd">✂️ Do not call</button>
        <button className="btn-app">📱 Download the app</button>
      </div>
    </div>
  )
}