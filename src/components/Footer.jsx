export default function Footer({ totalCount }) {
  return (
    <footer className="footer">
      <p>RHAMNA MARKET — ISTA Benguerir</p>
      <p>{totalCount} articles référencés</p>
    </footer>
  );
}