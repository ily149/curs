import '../css/main.css';

import Header from './classes/Header.js';
import MobileNav from './classes/MobileNav.js';
import BookingForm from './classes/BookingForm.js';
import HallsCarousel from './classes/HallsCarousel.js';
import Accordion from './classes/Accordion.js';
import MealsAPI from './classes/MealsAPI.js';
import ScrollAnimator from './classes/ScrollAnimator.js';

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  new ScrollAnimator('.fade-in', { threshold: 0.15 });
  new Header('siteHeader', 20);
  new MobileNav('burgerBtn', 'mainNav');
  new BookingForm('bookingModal', {
    formId: 'bookingForm',
    successId: 'bookingSuccess',
    triggerSelector: '[data-booking-trigger]',
  });
  new HallsCarousel({
    sliderId: 'hallsSlider',
    trackId: 'hallsTrack',
    prevBtnId: 'hallsPrev',
    nextBtnId: 'hallsNext',
  });
  new Accordion('.faq__list', '.faq__item');
  new MealsAPI('mealsApiBlock');
});
