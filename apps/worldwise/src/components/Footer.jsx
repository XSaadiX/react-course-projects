import styles from './Footer.module.css'
function Footer() {
    return (
        <footer className={styles.footer}>
            <p className={styles.copyright}>&copy; 2023 Your Company {new Date().getFullYear()} by WorldWise Inc.</p>
        </footer>
    );
}

export default Footer;
