'use strict';

window.addEventListener('DOMContentLoaded', () => {

  // =========================
  // ROOMS DIALOG (INDEX ONLY)
  // =========================
  const roomsSection = document.querySelector('#rooms');

  if (roomsSection) {
    roomsSection.addEventListener('click', evt => {
      const target = evt.target;

      if (target.classList.contains('open-dialg-btn')) {
        evt.preventDefault();

        const offerCard = target.closest('.roomies');
        const dialog = offerCard?.nextElementSibling;

        if (dialog && dialog.tagName === 'DIALOG') {
          dialog.showModal();
        }
      }
    });
  }

  // =========================
  // DESKTOP AMENITIES
  // =========================
  const amenitiesBtn = document.getElementById('amenitiesBtn');
  const amenitiesMenu = document.getElementById('amenitiesMenu');

  if (amenitiesBtn && amenitiesMenu) {
    amenitiesBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      amenitiesMenu.classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!amenitiesBtn.contains(e.target) && !amenitiesMenu.contains(e.target)) {
        amenitiesMenu.classList.add('hidden');
      }
    });
  }

  // =========================
  // "VIEW ALL ROOMS"
  // =========================
  const allRooms = document.querySelector('#more-rooms');

  if (allRooms) {
    allRooms.addEventListener('click', evt => {
      evt.preventDefault();
      alert('QASIM Says: No Rooms Available for Now');
    });
  }

  // =========================
  // MOBILE MENU
  // =========================
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      if (!mobileMenu.classList.contains('hidden')) {
        
        document.body.classList.remove('overflow-hidden');
      } 

      const icon = menuBtn.querySelector('span');
      icon.textContent = mobileMenu.classList.contains('hidden')
        ? 'menu'
        : 'close';
    });

    document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      mobileMenu.classList.add('hidden');
      menuBtn.querySelector('span').textContent = 'menu';
    }
  });
    

    document.querySelectorAll('#mobile-menu a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.querySelector('span').textContent = 'menu';
      });
    });
  }

 
  // MOBILE AMENITIES DROPDOWN
 
  const amenitiesBtnMobile = document.getElementById('amenities-btn');
  const amenitiesMenuMobile = document.getElementById('amenities-menu');
  const amenitiesIcon = document.getElementById('amenities-icon');

  if (amenitiesBtnMobile && amenitiesMenuMobile) {
    amenitiesBtnMobile.addEventListener('click', () => {
      amenitiesMenuMobile.classList.toggle('hidden');
      amenitiesIcon?.classList.toggle('rotate-180');
    });

    document.querySelectorAll('#amenities-menu a').forEach(link => {
      link.addEventListener('click', () => {
        amenitiesMenuMobile.classList.add('hidden');
        amenitiesIcon?.classList.remove('rotate-180');
      });
    });
  }

});
