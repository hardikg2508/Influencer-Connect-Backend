export default function HomePage() {
  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>Influencer Connect Mock API</h1>
      <p>Running on port 3001. Available endpoints:</p>
      <ul>
        <li>POST /auth/login</li>
        <li>GET /dashboard/admin-overview</li>
        <li>GET /dashboard/influencer-overview</li>
        <li>GET /campaigns</li>
        <li>GET /influencers</li>
        <li>GET /invoices</li>
        <li>GET /settings</li>
      </ul>
    </div>
  );
}
