import 'vanilla-cookieconsent/dist/cookieconsent.css';
import * as CookieConsent from 'vanilla-cookieconsent';

declare global { interface Window { gtag: (...a: any[]) => void } }

function syncConsent() {
  const analytics = CookieConsent.acceptedCategory('analytics');
  const marketing = CookieConsent.acceptedCategory('marketing');
  window.gtag('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: marketing ? 'granted' : 'denied',
    ad_user_data: marketing ? 'granted' : 'denied',
    ad_personalization: marketing ? 'granted' : 'denied',
  });
}

CookieConsent.run({
  guiOptions: {
    consentModal: { layout: 'box inline', position: 'bottom left', equalWeightButtons: true },
    preferencesModal: { equalWeightButtons: true },
  },
  categories: {
    necessary: { enabled: true, readOnly: true },
    analytics: {
      autoClear: {
        cookies: [{ name: /^_ga/ }, { name: '_clck' }, { name: '_clsk' }],
      },
    },
    marketing: {},
  },
  onConsent: syncConsent,
  onChange: syncConsent,
  language: {
    default: 'en',
    translations: {
      en: {
        consentModal: {
          title: 'We use cookies',
          description: 'We use analytics cookies to understand how the site is used. You can accept, reject or choose.',
          acceptAllBtn: 'Accept all',
          acceptNecessaryBtn: 'Reject all',
          showPreferencesBtn: 'Manage preferences',
        },
        preferencesModal: {
          title: 'Cookie preferences',
          acceptAllBtn: 'Accept all',
          acceptNecessaryBtn: 'Reject all',
          savePreferencesBtn: 'Save choices',
          sections: [
            { title: 'Strictly necessary', description: 'Required for the site to work.', linkedCategory: 'necessary' },
            { title: 'Analytics', description: 'Google Analytics and Microsoft Clarity, so we can see how the site is used.', linkedCategory: 'analytics' },
            { title: 'Marketing', description: 'Used for advertising and remarketing.', linkedCategory: 'marketing' },
          ],
        },
      },
    },
  },
});