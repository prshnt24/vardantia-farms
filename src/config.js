// Everything about the farm that you may need to change lives here.
// Values marked REPLACE are placeholders. `npm run build` warns while any remain.

export const farm = {
  name: 'Verdantia Farms',

  // Shown in the Contact section and used for the "call" and "email" links.
  phone: '+64 21 107 3237',
  whatsapp: '+64 21 107 3237', // the number customers message on WhatsApp
  email: 'verdantiafarms.nz@gmail.com',
  contactHours: 'Monday to Saturday, 9 am to 6 pm', // REPLACE if different

  // Free key from https://web3forms.com. Orders are emailed to the address
  // you used to create the key. The key is designed to be public.
  web3formsKey: '21e7121f-6c98-4401-a3b7-3e8505964ccd',

  // Used to format prices, e.g. 'INR' + 'en-IN', or 'NZD' + 'en-NZ'.
  currency: 'NZD',
  locale: 'en-NZ',
}

export const missingSetup = () =>
  [
    farm.phone.startsWith('+00') && 'phone',
    farm.email.endsWith('@example.com') && 'email',
    !farm.web3formsKey && 'web3formsKey',
  ].filter(Boolean)
