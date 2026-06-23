export default function Footer() {
  const currentYear =
    new Date().getFullYear();

  return (
    <footer className="site-footer">
      <p>
        © {currentYear} Matthew Plants
      </p>

      <p>
        Software development and data analytics
        portfolio
      </p>
    </footer>
  );
}
