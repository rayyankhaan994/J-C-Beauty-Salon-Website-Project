// EDIT THIS FILE to update salon details. Confirm the correct business address and contact numbers with the owner before publishing.
export const salon = {
  name: 'J&C Beauty Salon',
  tagline: 'Relax. Pamper. Refresh.',
  whatsapp: '971586895121',
  whatsappDisplay: '+971 58 689 5121',
  phone: '+971 55 268 9591', // DRAFT: confirm with owner
  appointmentPhone: '+971 52 609 4121', // DRAFT: confirm with owner
  address: 'Al Muwaij’i - Shareat Al Muwaiji, Abu Dhabi, United Arab Emirates', // DRAFT: confirm; poster shows a different address
  posterAddress: 'Suite 103, Same Building of Khairat Lebanon & Punjab Restaurant, beside Electra Park, Tourist Club Area, Abu Dhabi, UAE',
  facebook: '', // Add verified Facebook page URL
  instagram: 'https://www.instagram.com/j_and_c_beauty_salon/',
  hours: [
    { days: 'Monday – Thursday', time: '11:00 AM – 9:00 PM' },
    { days: 'Friday – Sunday', time: '10:00 AM – 10:00 PM' }
  ],
  hoursConfirmed: false,
  locationConfirmed: false,
  contactsConfirmed: false,
  promotion: { title: '10 Services for AED 89.99', subtitle: 'December Special Promotion', validity: '1 December – 31 December 2026', active: true }
}
export const bookingMessage = 'Hello! I would like to book an appointment at your beauty salon. Please share your available timings and services.'
export const whatsappUrl = (message = bookingMessage) => `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent(message)}`
