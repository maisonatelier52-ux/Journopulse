export default function StaticTop() {
  return (
    <>
      <header>
        <div className="header-inner">
          <a href="/" className="logo">
            Journo
            <span>
              Pulse
            </span>
          </a>
        </div>
      </header>
      <nav>
        <div className="nav-inner">
          <a href="/">
            Home
          </a>
          {" "}
          <a href="/us">
            U.S News
          </a>
          {" "}
          <a href="/technology">
            Technology
          </a>
          {" "}
          <a href="/business">
            Business
          </a>
          {" "}
          <a href="/politics">
            Politics
          </a>
          {" "}
          <a href="/world">
            World
          </a>
          {" "}
          <a href="/puertorico">
            puertorico
          </a>
          {" "}
          <a href="/banking-regulation">
            Banking & Regulation
          </a>
          {" "}
          <a href="/about">
            About Us
          </a>
        </div>
      </nav>
    </>
  );
}
