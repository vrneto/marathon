'use client';

import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        {/* Seção Principal */}
        <div className={styles.mainSection}>
          <div className={styles.logoSection}>
            <h3 className={styles.logo}>LOGO</h3>
            <p className={styles.description}>
              Transformando ideias em realidade com excelência e inovação.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987c6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.2 14.786 3.71 13.635 3.71 12.338s.49-2.448 1.416-3.353c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.926.905 1.416 2.056 1.416 3.353s-.49 2.448-1.416 3.353c-.875.807-2.026 1.297-3.323 1.297z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div className={styles.linksSection}>
            <div className={styles.linkGroup}>
              <h4 className={styles.groupTitle}>Empresa</h4>
              <ul className={styles.linkList}>
                <li><a href="#" className={styles.footerLink}>Sobre Nós</a></li>
                <li><a href="#" className={styles.footerLink}>Nossa História</a></li>
                <li><a href="#" className={styles.footerLink}>Equipe</a></li>
                <li><a href="#" className={styles.footerLink}>Carreiras</a></li>
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <h4 className={styles.groupTitle}>Serviços</h4>
              <ul className={styles.linkList}>
                <li><a href="#" className={styles.footerLink}>Consultoria</a></li>
                <li><a href="#" className={styles.footerLink}>Desenvolvimento</a></li>
                <li><a href="#" className={styles.footerLink}>Design</a></li>
                <li><a href="#" className={styles.footerLink}>Marketing</a></li>
              </ul>
            </div>

            <div className={styles.linkGroup}>
              <h4 className={styles.groupTitle}>Suporte</h4>
              <ul className={styles.linkList}>
                <li><a href="#" className={styles.footerLink}>Contato</a></li>
                <li><a href="#" className={styles.footerLink}>FAQ</a></li>
                <li><a href="#" className={styles.footerLink}>Blog</a></li>
                <li><a href="#" className={styles.footerLink}>Termos de Uso</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className={styles.newsletterSection}>
          <div className={styles.newsletterContent}>
            <h4 className={styles.newsletterTitle}>Newsletter</h4>
            <p className={styles.newsletterText}>
              Receba as últimas atualizações e ofertas especiais.
            </p>
            <form className={styles.newsletterForm}>
              <input 
                type="email" 
                placeholder="Seu melhor e-mail" 
                className={styles.newsletterInput}
                required
              />
              <button type="submit" className={styles.newsletterButton}>
                Inscrever
              </button>
            </form>
          </div>
        </div>

        {/* Divisor */}
        <div className={styles.divider}></div>

        {/* Rodapé Inferior */}
        <div className={styles.bottomSection}>
          <div className={styles.copyright}>
            <p>&copy; {currentYear} Sua Empresa. Todos os direitos reservados.</p>
          </div>
          <div className={styles.legalLinks}>
            <a href="#" className={styles.legalLink}>Política de Privacidade</a>
            <a href="#" className={styles.legalLink}>Termos de Serviço</a>
            <a href="#" className={styles.legalLink}>Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;