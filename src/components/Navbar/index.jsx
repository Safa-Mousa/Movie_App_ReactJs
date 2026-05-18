import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router"; 
import './navbar.css';
import { ThemeContext } from "../../context/theme";
import { useContext } from "react";
import { useTranslation } from "react-i18next";


function Header() {
    const { t, i18n } = useTranslation();
    const { theme } = useContext(ThemeContext);

    const changeLanguage = () => {
        const newLang = i18n.language === 'en' ? 'ar' : 'en';
        i18n.changeLanguage(newLang);
        localStorage.setItem('lang', newLang);
    };

    return (
        <Navbar expand="lg" bg={theme} variant={theme} className="py-3 shadow-sm sticky-top">
            <Container>
                <Navbar.Brand as={NavLink} to="/" className="fw-bold fs-3 text-color">
                    MovieDB
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto align-items-center">
                        <Nav.Link as={NavLink} to="/" end className="mx-2">{t("home")}</Nav.Link>
                        <Nav.Link as={NavLink} to="/movies" className="mx-2">{t("movies")}</Nav.Link>
                        <Nav.Link as={NavLink} to="/favorite" className="mx-2">{t("favorite")}</Nav.Link>
                        <Nav.Link as={NavLink} to="/about" className="mx-2">{t("about")}</Nav.Link>
                        <Nav.Link as={NavLink} to="/login" className="mx-2">{t("login")}</Nav.Link>
                        <Nav.Link as={NavLink} to="/register" className="mx-2">{t("register")}</Nav.Link>
                        <button 
                            className={`btn ${theme === 'dark' ? 'btn-outline-light' : 'btn-outline-dark'} ms-3 px-3`} 
                            onClick={changeLanguage}
                        >
                            {i18n.language === 'en' ? 'Ar' : 'En'}
                        </button>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
export default Header;