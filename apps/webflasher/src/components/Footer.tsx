import logoDark from '../assets/logo-dark.svg';

function Footer() {
  return (
    <footer className="Footer">
      <div className="FooterContent">
        <div className="FooterLeft">
          <img className="FooterLogo" src={logoDark} alt="Stadia" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
