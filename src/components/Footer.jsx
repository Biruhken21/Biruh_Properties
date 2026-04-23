import React from 'react';
import { useLanguage } from '../LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-white border-t border-neutral-100 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-8">
              <img src="/logo/logo-image.png" alt="Biruh Properties" className="w-12 h-12 object-contain" />
              <span className="text-xl font-black tracking-tighter uppercase">Biruh <span className="text-accent">Properties</span></span>
            </div>
            <p className="text-neutral-500 font-medium leading-relaxed mb-8">
              {t('footer.desc')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-10 text-neutral-900">{t('footer.navigation')}</h4>
            <ul className="space-y-4">
              {['home', 'properties', 'about', 'contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item}`} className="text-neutral-500 hover:text-accent font-bold transition-colors uppercase text-xs tracking-widest">{t(`nav.${item}`)}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-10 text-neutral-900">{t('footer.connect')}</h4>
            <ul className="space-y-6">
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 bg-neutral-50 rounded-xl flex items-center justify-center text-accent">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <span className="text-neutral-900 font-bold">biruhproperties@gmail.com</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 bg-neutral-50 rounded-xl flex items-center justify-center text-accent">
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
                <span className="text-neutral-900 font-bold">+251 946038646</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-10 text-neutral-900">Follow</h4>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/share/1DsdJ9WSFg/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-all group">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.74h-2.94v-3.411h2.94v-2.513c0-2.91 1.777-4.495 4.373-4.495 1.243 0 2.311.093 2.622.135v3.04l-1.799.001c-1.412 0-1.687.671-1.687 1.657v2.175h3.365l-.438 3.411h-2.927v8.74h6.066c.732 0 1.325-.593 1.325-1.325v-21.351c0-.732-.593-1.325-1.325-1.325z"/></svg>
              </a>
              <a href="https://vm.tiktok.com/ZS9NYKRUkVqbr-PKSVr/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center hover:bg-black hover:text-white transition-all group">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.9-.32-1.98-.23-2.81.33-.74.52-1.13 1.39-1.11 2.29.02.61.27 1.2.68 1.65.62.7 1.59.98 2.5.83.99-.14 1.83-.93 2.14-1.89.02-.31.02-.62.02-.93-.02-4.16-.01-8.32-.01-12.47z"/></svg>
              </a>
              <a href="https://t.me/Biruhye24" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center hover:bg-[#24A1DE] hover:text-white transition-all group">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10-10-4.477-10-10 4.477-10 10-10zm0 4.43c.121 0 .239.034.343.102l8.156 5.437c.214.143.341.38.341.631s-.127.488-.341.631l-8.156 5.437c-.104.068-.222.102-.343.102-.358 0-.643-.285-.643-.643v-11.054c0-.358.285-.643.643-.643z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-neutral-400 text-xs font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} Biruh Properties. {t('footer.rights')}
          </p>
          <p className="text-neutral-400 text-xs font-black uppercase tracking-[0.3em]">
             {t('footer.powered')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
