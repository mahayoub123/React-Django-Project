import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-bottom">
        <p>
          &copy; {currentYear} Developed By:Full-Stack Web Developer
          Engineer:Mahmoud Ayoub{" "}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
