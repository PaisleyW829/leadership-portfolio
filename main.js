/* ==================================================
   01. MOBILE NAVIGATION
   ================================================== */

   const menuToggle = document.querySelector('.menu-toggle');
   const navigation = document.querySelector('#navigation');
   const navigationLinks = navigation.querySelectorAll('a');
   
   
   // Open or close the mobile navigation menu
   
   menuToggle.addEventListener('click', () => {
   
       const isOpen = navigation.classList.toggle('open');
   
       menuToggle.setAttribute('aria-expanded', String(isOpen));
   
   });
   
   
   // Close the menu after selecting a navigation link
   
   navigationLinks.forEach(link => {
   
       link.addEventListener('click', () => {
   
           navigation.classList.remove('open');
   
           menuToggle.setAttribute('aria-expanded', 'false');
   
       });
   
   });
   
   
   /* ==================================================
      02. PRINT AND SAVE AS PDF
      ================================================== */
   
   const printButton = document.querySelector('.print-button');
   
   printButton.addEventListener('click', () => {
   
       window.print();
   
   });
   
   
   /* ==================================================
      03. LPI SCORE GAP CALCULATION
      ================================================== */
   
   const chart = document.querySelector('#lpi-chart');
   const chartRows = chart.querySelectorAll('.chart-row');
   
   
   // Calculate the difference between observer and self scores
   
   chartRows.forEach(row => {
   
       const observerScore = Number(row.dataset.observer);
       const selfScore = Number(row.dataset.self);
   
       const scoreGap = observerScore - selfScore;
   
   
       // Create a label displaying the score difference
   
       const gapLabel = document.createElement('span');
   
       gapLabel.className = 'gap-value';
   
       gapLabel.textContent =
           `Observer − self: +${scoreGap.toFixed(1)} points`;
   
   
       // Add the label to the corresponding chart row
   
       row.appendChild(gapLabel);
   
   });
   
   
   /* ==================================================
      04. SHOW AND HIDE LPI SCORE GAPS
      ================================================== */
   
   const chartToggle = document.querySelector('.chart-toggle');
   
   chartToggle.addEventListener('click', () => {
   
       const showGaps = chart.classList.toggle('show-gaps');
   
   
       // Update the button's accessibility state
   
       chartToggle.setAttribute('aria-pressed', String(showGaps));
   
   
       // Update the button text
   
       chartToggle.textContent = showGaps
           ? 'Hide gaps'
           : 'Show gaps';
   
   });
   
   
   /* ==================================================
      05. ACTIVE NAVIGATION ON SCROLL
      ================================================== */
   
   // Check whether the browser supports IntersectionObserver
   
   if ('IntersectionObserver' in window) {
   
       const chapters = document.querySelectorAll('.chapter');
   
   
       // Configure the section detection area
   
       const observerOptions = {
           rootMargin: '-15% 0px -60% 0px'
       };
   
   
       // Detect which portfolio section is currently visible
   
       const sectionObserver = new IntersectionObserver(entries => {
   
           entries.forEach(entry => {
   
               if (entry.isIntersecting) {
   
                   const currentSection = '#' + entry.target.id;
   
   
                   // Highlight the corresponding navigation link
   
                   navigationLinks.forEach(link => {
   
                       const isActive = link.hash === currentSection;
   
                       link.classList.toggle('active', isActive);
   
   
                       // Update accessibility information
   
                       if (isActive) {
   
                           link.setAttribute('aria-current', 'location');
   
                       } else {
   
                           link.removeAttribute('aria-current');
   
                       }
   
                   });
   
               }
   
           });
   
       }, observerOptions);
   
   
       // Observe every portfolio section
   
       chapters.forEach(section => {
   
           sectionObserver.observe(section);
   
       });
   
   }