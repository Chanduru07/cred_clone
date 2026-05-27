const Footer = () => {
  return (
    <footer className="bg-black px-8 py-20 border-t border-zinc-800">

      <h1 className="text-4xl font-bold mb-10">
        CRED
      </h1>

      <div className="grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="font-bold mb-4">
            About
          </h2>

          <p>Company</p>
          <p>Careers</p>
        </div>

        <div>
          <h2 className="font-bold mb-4">
            Legal
          </h2>

          <p>Privacy Policy</p>
          <p>Terms</p>
        </div>

        <div>
          <h2 className="font-bold mb-4">
            Social
          </h2>

          <p>Instagram</p>
          <p>Twitter</p>
        </div>

      </div>

    </footer>
  );
};

export default Footer;