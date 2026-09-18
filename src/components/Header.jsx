const Header = () => {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand" aria-label="NorthStar Studio home">
          NorthStar Studio
        </div>

        <nav className="main-nav" aria-label="Main Navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
