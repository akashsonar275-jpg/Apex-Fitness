/**
 * APEX FITNESS - Robust Interactive JavaScript Engine
 * Production-ready modular implementation with bulletproof modal, theme, and animation engines
 */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     0. Toast Notification Engine (Declared first so all modules can call it)
     -------------------------------------------------------------------------- */
  const toastContainer = document.getElementById('toast-container');

  function showToast(title, message, type = 'info') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `flex items-start gap-3 p-4 rounded-xl shadow-2xl border backdrop-blur-xl transition-all duration-300 transform translate-y-4 opacity-0 max-w-md w-full pointer-events-auto ${
      type === 'success' 
        ? 'bg-dark-900/95 border-emerald-500/50 text-white shadow-emerald-950/50' 
        : type === 'error'
        ? 'bg-dark-900/95 border-red-500/50 text-white shadow-red-950/50'
        : 'bg-dark-900/95 border-red-500/50 text-white shadow-red-950/30'
    }`;

    const iconSvg = type === 'success' 
      ? `<svg class="w-6 h-6 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
      : type === 'error'
      ? `<svg class="w-6 h-6 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
      : `<svg class="w-6 h-6 text-red-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;

    toast.innerHTML = `
      ${iconSvg}
      <div class="flex-1">
        <h4 class="font-bold text-sm font-heading">${title}</h4>
        <p class="text-xs text-gray-300 mt-0.5 leading-relaxed">${message}</p>
      </div>
      <button class="text-gray-400 hover:text-white transition-colors p-1" aria-label="Close notification">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
    `;

    const closeBtn = toast.querySelector('button');
    closeBtn.addEventListener('click', () => {
      toast.classList.add('opacity-0', 'translate-y-4');
      setTimeout(() => toast.remove(), 300);
    });

    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    setTimeout(() => {
      if (toast.parentElement) {
        toast.classList.add('opacity-0', 'translate-y-4');
        setTimeout(() => toast.remove(), 300);
      }
    }, 5000);
  }

  window.showApexToast = showToast;

  /* --------------------------------------------------------------------------
     1. Dark & Light Mode Theme Switcher (Persistent State)
     -------------------------------------------------------------------------- */
  const themeToggleBtns = [
    document.getElementById('theme-toggle-btn'),
    document.getElementById('mobile-theme-toggle-btn-nav'),
    document.getElementById('mobile-drawer-theme-toggle-btn')
  ].filter(Boolean);

  function getSavedTheme() {
    return localStorage.getItem('apex_theme') || 'dark';
  }

  function applyTheme(theme, notify = false) {
    const sunIcons = document.querySelectorAll('.theme-icon-sun');
    const moonIcons = document.querySelectorAll('.theme-icon-moon');

    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
      localStorage.setItem('apex_theme', 'light');
      sunIcons.forEach(i => i.classList.add('hidden'));
      moonIcons.forEach(i => i.classList.remove('hidden'));
      if (notify) {
        showToast('Light Mode Activated ☀️', 'Switched to daytime contrast theme.', 'info');
      }
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
      localStorage.setItem('apex_theme', 'dark');
      sunIcons.forEach(i => i.classList.remove('hidden'));
      moonIcons.forEach(i => i.classList.add('hidden'));
      if (notify) {
        showToast('Dark Mode Activated 🌙', 'Switched to signature pure carbon athletic theme.', 'info');
      }
    }
  }

  // Set initial theme
  applyTheme(getSavedTheme(), false);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const current = document.documentElement.classList.contains('light') ? 'light' : 'dark';
      const next = current === 'light' ? 'dark' : 'light';
      applyTheme(next, true);
    });
  });

  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  /* --------------------------------------------------------------------------
     2. Navigation, Sticky Navbar, ScrollSpy & Mobile Drawer
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id], header[id]');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const closeDrawerBtn = document.getElementById('close-drawer-btn');
  const drawerOverlay = document.getElementById('drawer-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  // Back to top & scroll progress ring
  const backToTopBtn = document.getElementById('back-to-top');
  const progressRing = document.getElementById('progress-ring-circle');
  const circumference = 2 * Math.PI * 18; // radius = 18

  if (progressRing) {
    progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
    progressRing.style.strokeDashoffset = circumference;
  }

  function handleScroll() {
    const scrollY = window.scrollY;
    
    // Sticky navbar glass style
    if (scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }

    // Back to top & scroll progress ring
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = docHeight > 0 ? (scrollY / docHeight) : 0;
    
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
      } else {
        backToTopBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');
        backToTopBtn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
      }
    }

    if (progressRing) {
      const offset = circumference - (scrollPercent * circumference);
      progressRing.style.strokeDashoffset = offset;
    }

    // ScrollSpy active link indicator
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile menu drawer open/close
  function openMobileMenu() {
    if (!mobileDrawer || !drawerOverlay) return;
    mobileDrawer.classList.remove('translate-x-full');
    drawerOverlay.classList.remove('opacity-0', 'pointer-events-none');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileDrawer || !drawerOverlay) return;
    mobileDrawer.classList.add('translate-x-full');
    drawerOverlay.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
  }

  mobileMenuBtn?.addEventListener('click', openMobileMenu);
  closeDrawerBtn?.addEventListener('click', closeMobileMenu);
  drawerOverlay?.addEventListener('click', closeMobileMenu);
  
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* --------------------------------------------------------------------------
     3. Animated Statistics Counters & Scroll Reveal
     -------------------------------------------------------------------------- */
  const statCounters = document.querySelectorAll('.stat-counter');
  let statsCounted = false;

  function animateCounters() {
    statCounters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';
      const duration = 2000;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 4);
        const currentCount = Math.floor(easeProgress * target);
        
        counter.textContent = `${prefix}${currentCount.toLocaleString()}${suffix}`;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = `${prefix}${target.toLocaleString()}${suffix}`;
        }
      }
      requestAnimationFrame(updateCounter);
    });
  }

  const statsSection = document.getElementById('stats-container') || document.querySelector('.hero-stats');
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !statsCounted) {
          statsCounted = true;
          animateCounters();
        }
      });
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
  }

  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  /* --------------------------------------------------------------------------
     4. Interactive BMI Calculator with Speedometer Gauge
     -------------------------------------------------------------------------- */
  const bmiForm = document.getElementById('bmi-form');
  const unitMetricBtn = document.getElementById('unit-metric');
  const unitImperialBtn = document.getElementById('unit-imperial');
  const metricInputs = document.getElementById('metric-inputs');
  const imperialInputs = document.getElementById('imperial-inputs');
  
  const heightCmInput = document.getElementById('bmi-height-cm');
  const heightCmRange = document.getElementById('bmi-height-cm-range');
  const weightKgInput = document.getElementById('bmi-weight-kg');
  const weightKgRange = document.getElementById('bmi-weight-kg-range');
  const ageInput = document.getElementById('bmi-age');
  
  const heightFtInput = document.getElementById('bmi-height-ft');
  const heightInInput = document.getElementById('bmi-height-in');
  const weightLbsInput = document.getElementById('bmi-weight-lbs');

  const bmiNeedle = document.getElementById('bmi-needle');
  const bmiScoreDisplay = document.getElementById('bmi-score');
  const bmiCategoryBadge = document.getElementById('bmi-category-badge');
  const bmiCategoryText = document.getElementById('bmi-category-text');
  const bmiIdealWeight = document.getElementById('bmi-ideal-weight');
  const bmiCalories = document.getElementById('bmi-calories');
  const bmiProtein = document.getElementById('bmi-protein');
  const bmiRecommendation = document.getElementById('bmi-recommendation');
  const bmiResetBtn = document.getElementById('bmi-reset-btn');

  let currentUnit = 'metric';
  let selectedGender = 'male';

  const genderBtns = document.querySelectorAll('.gender-btn');
  genderBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      genderBtns.forEach(b => {
        b.classList.remove('bg-red-600/20', 'border-red-500', 'text-red-400');
        b.classList.add('bg-dark-800/80', 'border-white/10', 'text-gray-400');
      });
      btn.classList.remove('bg-dark-800/80', 'border-white/10', 'text-gray-400');
      btn.classList.add('bg-red-600/20', 'border-red-500', 'text-red-400');
      selectedGender = btn.getAttribute('data-gender');
      calculateBMI();
    });
  });

  unitMetricBtn?.addEventListener('click', () => {
    if (currentUnit === 'metric') return;
    currentUnit = 'metric';
    unitMetricBtn.classList.add('bg-red-600', 'text-white');
    unitMetricBtn.classList.remove('bg-dark-800', 'text-gray-400');
    unitImperialBtn.classList.remove('bg-red-600', 'text-white');
    unitImperialBtn.classList.add('bg-dark-800', 'text-gray-400');
    metricInputs?.classList.remove('hidden');
    imperialInputs?.classList.add('hidden');
    calculateBMI();
  });

  unitImperialBtn?.addEventListener('click', () => {
    if (currentUnit === 'imperial') return;
    currentUnit = 'imperial';
    unitImperialBtn.classList.add('bg-red-600', 'text-white');
    unitImperialBtn.classList.remove('bg-dark-800', 'text-gray-400');
    unitMetricBtn.classList.remove('bg-red-600', 'text-white');
    unitMetricBtn.classList.add('bg-dark-800', 'text-gray-400');
    imperialInputs?.classList.remove('hidden');
    metricInputs?.classList.add('hidden');
    calculateBMI();
  });

  function bindInputRange(numInput, rangeInput) {
    if (!numInput || !rangeInput) return;
    numInput.addEventListener('input', () => {
      rangeInput.value = numInput.value;
      calculateBMI();
    });
    rangeInput.addEventListener('input', () => {
      numInput.value = rangeInput.value;
      calculateBMI();
    });
  }

  bindInputRange(heightCmInput, heightCmRange);
  bindInputRange(weightKgInput, weightKgRange);

  [heightFtInput, heightInInput, weightLbsInput, ageInput].forEach(inp => {
    inp?.addEventListener('input', calculateBMI);
  });

  function calculateBMI() {
    let weightKg = 0;
    let heightM = 0;
    const age = parseInt(ageInput?.value || '25', 10);

    if (currentUnit === 'metric') {
      const cm = parseFloat(heightCmInput?.value || '175');
      weightKg = parseFloat(weightKgInput?.value || '70');
      heightM = cm / 100;
    } else {
      const feet = parseFloat(heightFtInput?.value || '5');
      const inches = parseFloat(heightInInput?.value || '9');
      const totalInches = (feet * 12) + inches;
      heightM = (totalInches * 2.54) / 100;
      const lbs = parseFloat(weightLbsInput?.value || '154');
      weightKg = lbs * 0.45359237;
    }

    if (heightM <= 0 || weightKg <= 0) return;

    const bmi = weightKg / (heightM * heightM);
    const bmiFixed = bmi.toFixed(1);

    if (bmiScoreDisplay) {
      bmiScoreDisplay.textContent = bmiFixed;
    }

    let category = '';
    let categoryColorClass = '';
    let categoryBadgeBg = '';
    let needleAngle = -90;
    let recommendation = '';

    const clampedBmi = Math.max(12, Math.min(40, bmi));
    needleAngle = -90 + ((clampedBmi - 12) / (40 - 12)) * 180;

    if (bmiNeedle) {
      bmiNeedle.style.transform = `rotate(${needleAngle}deg)`;
    }

    const minHealthyWeight = (18.5 * heightM * heightM).toFixed(1);
    const maxHealthyWeight = (24.9 * heightM * heightM).toFixed(1);

    let bmr = (10 * weightKg) + (6.25 * (heightM * 100)) - (5 * age);
    bmr = selectedGender === 'male' ? bmr + 5 : bmr - 161;
    const tdee = Math.round(bmr * 1.45);
    const proteinMin = Math.round(weightKg * 1.6);
    const proteinMax = Math.round(weightKg * 2.2);

    if (bmi < 18.5) {
      category = 'Underweight';
      categoryColorClass = 'text-blue-400';
      categoryBadgeBg = 'bg-blue-500/20 text-blue-400 border-blue-500/40';
      recommendation = 'You are currently below optimal weight. We recommend our **Muscle Building** program with a hyper-caloric clean bulking plan rich in protein and complex carbohydrates to build strong lean muscle tissue.';
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      category = 'Normal Weight';
      categoryColorClass = 'text-emerald-400';
      categoryBadgeBg = 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      recommendation = 'Congratulations! You are within a healthy BMI range. Focus on athletic performance, progressive overload, core stability, and athletic conditioning with our **Strength Training** or **CrossFit** programs.';
    } else if (bmi >= 25.0 && bmi <= 29.9) {
      category = 'Overweight';
      categoryColorClass = 'text-amber-400';
      categoryBadgeBg = 'bg-amber-500/20 text-amber-400 border-amber-500/40';
      recommendation = 'Your BMI indicates elevated body mass. We recommend a structured caloric deficit alongside high-intensity interval conditioning and resistance training in our **Weight Loss** program.';
    } else {
      category = 'Obese';
      categoryColorClass = 'text-red-500';
      categoryBadgeBg = 'bg-red-500/20 text-red-400 border-red-500/40';
      recommendation = 'Your current score poses cardiovascular health risks. Our certified coaches can guide you through our **Personal Training** & **Cardio & Conditioning** blueprint for safe, sustainable fat loss.';
    }

    if (bmiCategoryBadge) {
      bmiCategoryBadge.className = `inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${categoryBadgeBg}`;
      bmiCategoryBadge.textContent = category;
    }

    if (bmiCategoryText) {
      bmiCategoryText.textContent = category;
      bmiCategoryText.className = `text-xl font-bold ${categoryColorClass}`;
    }

    if (bmiIdealWeight) bmiIdealWeight.textContent = `${minHealthyWeight} – ${maxHealthyWeight} kg`;
    if (bmiCalories) bmiCalories.textContent = `~${tdee.toLocaleString()} kcal/day`;
    if (bmiProtein) bmiProtein.textContent = `${proteinMin} – ${proteinMax} g/day`;
    if (bmiRecommendation) bmiRecommendation.innerHTML = recommendation;
  }

  bmiForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    calculateBMI();
    showToast('BMI Calculated Successfully!', 'Your personalized fitness metrics and recommendations are ready.', 'success');
  });

  bmiResetBtn?.addEventListener('click', () => {
    if (heightCmInput) heightCmInput.value = '175';
    if (heightCmRange) heightCmRange.value = '175';
    if (weightKgInput) weightKgInput.value = '70';
    if (weightKgRange) weightKgRange.value = '70';
    if (ageInput) ageInput.value = '25';
    calculateBMI();
    showToast('Calculator Reset', 'Inputs have been reset to default values.', 'info');
  });

  calculateBMI();

  /* --------------------------------------------------------------------------
     5. Interactive Before/After Transformation Draggable Slider
     -------------------------------------------------------------------------- */
  const sliderContainers = document.querySelectorAll('.comparison-slider-container');

  sliderContainers.forEach(container => {
    const afterImage = container.querySelector('.comparison-slider-after');
    const handle = container.querySelector('.comparison-slider-handle');
    let isDragging = false;

    function setSliderPosition(x) {
      const rect = container.getBoundingClientRect();
      let pos = (x - rect.left) / rect.width;
      pos = Math.max(0.05, Math.min(0.95, pos));
      const percentage = pos * 100;
      
      if (afterImage) afterImage.style.width = `${percentage}%`;
      if (handle) handle.style.left = `${percentage}%`;
    }

    container.addEventListener('mousedown', (e) => {
      isDragging = true;
      setSliderPosition(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      setSliderPosition(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    container.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches.length > 0) {
        setSliderPosition(e.touches[0].clientX);
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      if (e.touches.length > 0) {
        setSliderPosition(e.touches[0].clientX);
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });
  });

  /* --------------------------------------------------------------------------
     6. Membership Billing Switcher & Join Modal Pre-Selection
     -------------------------------------------------------------------------- */
  const billingToggle = document.getElementById('billing-toggle');
  const priceBasic = document.getElementById('price-basic');
  const pricePro = document.getElementById('price-pro');
  const priceElite = document.getElementById('price-elite');
  const periodLabels = document.querySelectorAll('.price-period');

  const prices = {
    monthly: { basic: '₹999', pro: '₹1,999', elite: '₹3,499' },
    annual: { basic: '₹799', pro: '₹1,599', elite: '₹2,799' }
  };

  let currentBilling = 'monthly';

  billingToggle?.addEventListener('change', () => {
    currentBilling = billingToggle.checked ? 'annual' : 'monthly';
    
    if (priceBasic) priceBasic.textContent = prices[currentBilling].basic;
    if (pricePro) pricePro.textContent = prices[currentBilling].pro;
    if (priceElite) priceElite.textContent = prices[currentBilling].elite;

    periodLabels.forEach(label => {
      label.textContent = currentBilling === 'annual' ? '/mo (billed annually)' : '/month';
    });
  });

  // Modal Dialogs Engine
  const joinModal = document.getElementById('join-modal');
  const joinModalPlanSelect = document.getElementById('join-plan-select');
  const joinModalCloseBtn = document.getElementById('join-modal-close');
  const joinModalOverlay = document.getElementById('join-modal-overlay');
  const joinPlanBtns = document.querySelectorAll('.join-plan-btn');

  function openJoinModal(planName = 'Pro') {
    if (!joinModal) return;
    if (joinModalPlanSelect) {
      joinModalPlanSelect.value = planName;
    }
    joinModal.classList.remove('hidden');
    joinModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeJoinModal() {
    if (!joinModal) return;
    joinModal.classList.add('hidden');
    joinModal.style.display = 'none';
    document.body.style.overflow = '';
  }

  joinPlanBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const plan = btn.getAttribute('data-plan') || 'Pro';
      openJoinModal(plan);
    });
  });

  joinModalCloseBtn?.addEventListener('click', closeJoinModal);
  joinModalOverlay?.addEventListener('click', closeJoinModal);
  joinModal?.addEventListener('click', (e) => {
    if (e.target === joinModal) closeJoinModal();
  });

  const joinForm = document.getElementById('join-form');
  joinForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('join-name')?.value || 'Athlete';
    const plan = joinModalPlanSelect?.value || 'Membership';
    closeJoinModal();
    showToast(`Welcome to Apex Fitness, ${name}! 🎉`, `Your ${plan} membership enrollment has been initiated. Our team will contact you shortly to activate your biometric access.`, 'success');
    joinForm.reset();
  });

  /* --------------------------------------------------------------------------
     7. Program Detail Modal ("Learn More")
     -------------------------------------------------------------------------- */
  const programData = {
    'strength': {
      title: 'Strength Training',
      tagline: 'Build Raw Power, Master Barbell Mechanics & Elevate PRs',
      intensity: 'High (85-95% 1RM)',
      burn: '500 - 750 kcal/session',
      schedule: 'Mon, Wed, Fri (60 mins)',
      targetMuscles: 'Full Body, Quads, Hamstrings, Chest, Back, Shoulders',
      coach: 'Rahul Sharma (CSCS Certified)',
      description: 'Our Strength Training program is engineered for individuals looking to increase foundational muscle mass, improve bone mineral density, and maximize athletic performance. Through progressive barbell overload (Squats, Deadlifts, Bench Press, Overhead Press) paired with biomechanical assistance work, you will break plateaus and forge ironclad durability.'
    },
    'weight-loss': {
      title: 'Weight Loss & Shred',
      tagline: 'Metabolic Conditioning & Sustainable Body Recomposition',
      intensity: 'Moderate to High (EPOC Focused)',
      burn: '600 - 900 kcal/session',
      schedule: 'Mon to Sat (45-60 mins)',
      targetMuscles: 'Full Body, Core, Glutes, Cardiovascular System',
      coach: 'Priya Patil (ACE Elite Specialist)',
      description: 'Ditch boring endless cardio. Our fat loss system combines high-density resistance circuits, metabolic intervals, and customized macronutrient periodization. You will preserve metabolically active muscle while torching visceral fat and accelerating your basal metabolic rate for sustainable, lasting results.'
    },
    'muscle-building': {
      title: 'Muscle Building (Hypertrophy)',
      tagline: 'Sculpt Symmetrical Mass with Optimized Mechanical Tension',
      intensity: 'High Volume (Hypertrophy Zones)',
      burn: '450 - 650 kcal/session',
      schedule: '4-5 Days Split Routine',
      targetMuscles: 'Chest, Biceps, Triceps, Lats, Deltoids, Quads',
      coach: 'Aman Khan (10+ Yrs Bodybuilding Coach)',
      description: 'Designed for physique transformation, this program integrates mechanical tension, muscle damage, and metabolic stress across a structured Push-Pull-Legs or Upper-Lower split. We optimize time-under-tension and progressive micro-loading so you build dense, proportional muscle.'
    },
    'crossfit': {
      title: 'CrossFit & Functional Fitness',
      tagline: 'High-Octane Functional Stamina, Agility & Work Capacity',
      intensity: 'Extreme (WOD & MetCon)',
      burn: '700 - 1000 kcal/session',
      schedule: 'Mon, Tue, Thu, Fri, Sat (45 mins)',
      targetMuscles: 'Full Body Kinetic Chain, Core, Grip, Lungs',
      coach: 'Rahul Sharma & Guest Athletes',
      description: 'Unleash peak functional athletic performance. Combining Olympic weightlifting, gymnastics, kettlebells, rowing, and assault bike sprints, our CrossFit WODs test your cardiovascular endurance, power, agility, and mental toughness.'
    },
    'personal-training': {
      title: '1-on-1 Personal Training',
      tagline: 'Bespoke Coaching, Dedicated Mentorship & Rapid Results',
      intensity: 'Customized to Your Individual Level',
      burn: 'Tailored (400 - 800 kcal)',
      schedule: 'Flexible Private Booking (24/7)',
      targetMuscles: 'Custom Goal Alignment & Posture Correction',
      coach: 'Dedicated Master Coach of Your Choice',
      description: 'Experience the gold standard of fitness training. You get a dedicated coach guiding every rep, monitoring form in real-time, structuring your weekly nutrition, and conducting monthly 3D body composition assessments for rapid, injury-free progress.'
    },
    'cardio': {
      title: 'Cardio & Conditioning',
      tagline: 'Cardiorespiratory Endurance, Heart Health & Stamina',
      intensity: 'Aerobic & Anaerobic Thresholds',
      burn: '550 - 800 kcal/session',
      schedule: 'Daily Morning & Evening Slots',
      targetMuscles: 'Heart, Lungs, Calves, Legs, Core',
      coach: 'Sneha Joshi & Priya Patil',
      description: 'Boost VO2 max, reduce resting heart rate, and enhance stamina with our state-of-the-art curved treadmills, Concept2 rowers, SkiErgs, and high-energy spin intervals set to pulse-pounding rhythm tracks.'
    }
  };

  const programModal = document.getElementById('program-modal');
  const programModalTitle = document.getElementById('program-modal-title');
  const programModalTagline = document.getElementById('program-modal-tagline');
  const programModalIntensity = document.getElementById('program-modal-intensity');
  const programModalBurn = document.getElementById('program-modal-burn');
  const programModalSchedule = document.getElementById('program-modal-schedule');
  const programModalTarget = document.getElementById('program-modal-target');
  const programModalCoach = document.getElementById('program-modal-coach');
  const programModalDesc = document.getElementById('program-modal-desc');
  const programModalCloseBtn = document.getElementById('program-modal-close');
  const programModalOverlay = document.getElementById('program-modal-overlay');
  const programModalEnrollBtn = document.getElementById('program-modal-enroll-btn');
  const learnMoreBtns = document.querySelectorAll('.program-learn-more-btn');

  function openProgramModal(progKey) {
    const data = programData[progKey];
    if (!data || !programModal) return;

    if (programModalTitle) programModalTitle.textContent = data.title;
    if (programModalTagline) programModalTagline.textContent = data.tagline;
    if (programModalIntensity) programModalIntensity.textContent = data.intensity;
    if (programModalBurn) programModalBurn.textContent = data.burn;
    if (programModalSchedule) programModalSchedule.textContent = data.schedule;
    if (programModalTarget) programModalTarget.textContent = data.targetMuscles;
    if (programModalCoach) programModalCoach.textContent = data.coach;
    if (programModalDesc) programModalDesc.textContent = data.description;

    programModal.classList.remove('hidden');
    programModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeProgramModal() {
    if (!programModal) return;
    programModal.classList.add('hidden');
    programModal.style.display = 'none';
    document.body.style.overflow = '';
  }

  learnMoreBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const progKey = btn.getAttribute('data-program');
      openProgramModal(progKey);
    });
  });

  programModalCloseBtn?.addEventListener('click', closeProgramModal);
  programModalOverlay?.addEventListener('click', closeProgramModal);
  programModal?.addEventListener('click', (e) => {
    if (e.target === programModal) closeProgramModal();
  });
  
  programModalEnrollBtn?.addEventListener('click', () => {
    closeProgramModal();
    const contactSelect = document.getElementById('contact-program');
    if (contactSelect && programModalTitle) {
      contactSelect.value = programModalTitle.textContent;
    }
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
    showToast('Program Selected', `Selected "${programModalTitle?.textContent}". Complete the message below to get started!`, 'info');
  });

  /* --------------------------------------------------------------------------
     8. Filterable Gallery & Fullscreen Lightbox
     -------------------------------------------------------------------------- */
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxOverlay = document.getElementById('lightbox-overlay');

  let currentGalleryIndex = 0;
  let activeGalleryItems = Array.from(galleryItems);

  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      
      galleryFilterBtns.forEach(b => {
        b.classList.remove('bg-red-600', 'text-white', 'border-red-500');
        b.classList.add('bg-dark-800/80', 'text-gray-400', 'border-white/10');
      });
      btn.classList.add('bg-red-600', 'text-white', 'border-red-500');
      btn.classList.remove('bg-dark-800/80', 'text-gray-400', 'border-white/10');

      activeGalleryItems = [];
      galleryItems.forEach(item => {
        const cat = item.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          item.style.display = 'block';
          item.classList.remove('scale-95', 'opacity-0');
          item.classList.add('scale-100', 'opacity-100');
          activeGalleryItems.push(item);
        } else {
          item.style.display = 'none';
          item.classList.add('scale-95', 'opacity-0');
        }
      });
    });
  });

  function openLightbox(index) {
    if (!lightboxModal || activeGalleryItems.length === 0) return;
    if (index < 0) index = activeGalleryItems.length - 1;
    if (index >= activeGalleryItems.length) index = 0;
    currentGalleryIndex = index;

    const item = activeGalleryItems[currentGalleryIndex];
    const img = item.querySelector('img');
    const caption = item.getAttribute('data-title') || img?.alt || 'Apex Facility';

    if (lightboxImg && img) lightboxImg.src = img.src;
    if (lightboxCaption) lightboxCaption.textContent = caption;

    lightboxModal.classList.remove('hidden');
    lightboxModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.add('hidden');
    lightboxModal.style.display = 'none';
    document.body.style.overflow = '';
  }

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const idx = activeGalleryItems.indexOf(item);
      openLightbox(idx !== -1 ? idx : 0);
    });
  });

  lightboxPrev?.addEventListener('click', (e) => {
    e.stopPropagation();
    openLightbox(currentGalleryIndex - 1);
  });

  lightboxNext?.addEventListener('click', (e) => {
    e.stopPropagation();
    openLightbox(currentGalleryIndex + 1);
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxOverlay?.addEventListener('click', closeLightbox);
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  /* --------------------------------------------------------------------------
     9. Trainer Booking Modal
     -------------------------------------------------------------------------- */
  const bookTrainerBtns = document.querySelectorAll('.book-trainer-btn');
  const trainerModal = document.getElementById('trainer-modal');
  const trainerModalName = document.getElementById('trainer-modal-name');
  const trainerModalCloseBtn = document.getElementById('trainer-modal-close');
  const trainerModalOverlay = document.getElementById('trainer-modal-overlay');
  const trainerForm = document.getElementById('trainer-form');

  function openTrainerModal(trainerName = 'Master Coach') {
    if (!trainerModal) return;
    if (trainerModalName) trainerModalName.textContent = trainerName;
    trainerModal.classList.remove('hidden');
    trainerModal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeTrainerModal() {
    if (!trainerModal) return;
    trainerModal.classList.add('hidden');
    trainerModal.style.display = 'none';
    document.body.style.overflow = '';
  }

  bookTrainerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const trainer = btn.getAttribute('data-trainer') || 'Master Coach';
      openTrainerModal(trainer);
    });
  });

  trainerModalCloseBtn?.addEventListener('click', closeTrainerModal);
  trainerModalOverlay?.addEventListener('click', closeTrainerModal);
  trainerModal?.addEventListener('click', (e) => {
    if (e.target === trainerModal) closeTrainerModal();
  });

  trainerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const trainer = trainerModalName?.textContent || 'Coach';
    closeTrainerModal();
    showToast('Session Booked! 🏋️‍♂️', `Your free 30-minute 1-on-1 assessment with ${trainer} has been confirmed. We've sent details to your phone.`, 'success');
    trainerForm.reset();
  });

  // Global ESC Key Listener for all Modals
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeJoinModal();
      closeProgramModal();
      closeTrainerModal();
      closeLightbox();
      closeMobileMenu();
    }
    if (lightboxModal && lightboxModal.style.display === 'flex') {
      if (e.key === 'ArrowLeft') openLightbox(currentGalleryIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(currentGalleryIndex + 1);
    }
  });

  /* --------------------------------------------------------------------------
     10. Contact Form Real-time Validation & Submission Toast
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const contactName = document.getElementById('contact-name');
  const contactEmail = document.getElementById('contact-email');
  const contactPhone = document.getElementById('contact-phone');
  const contactProgram = document.getElementById('contact-program');
  const contactMessage = document.getElementById('contact-message');
  const contactSubmitBtn = document.getElementById('contact-submit-btn');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    return /^[0-9+() -]{10,15}$/.test(phone.trim());
  }

  function setFieldError(field, errorId, errorMsg) {
    field.classList.add('border-red-500', 'bg-red-500/10');
    field.classList.remove('border-white/10');
    const errEl = document.getElementById(errorId);
    if (errEl) {
      errEl.textContent = errorMsg;
      errEl.classList.remove('hidden');
    }
  }

  function clearFieldError(field, errorId) {
    field.classList.remove('border-red-500', 'bg-red-500/10');
    field.classList.add('border-white/10');
    const errEl = document.getElementById(errorId);
    if (errEl) {
      errEl.classList.add('hidden');
    }
  }

  contactName?.addEventListener('input', () => {
    if (contactName.value.trim().length >= 2) clearFieldError(contactName, 'error-contact-name');
  });

  contactEmail?.addEventListener('input', () => {
    if (validateEmail(contactEmail.value.trim())) clearFieldError(contactEmail, 'error-contact-email');
  });

  contactPhone?.addEventListener('input', () => {
    if (validatePhone(contactPhone.value)) clearFieldError(contactPhone, 'error-contact-phone');
  });

  contactMessage?.addEventListener('input', () => {
    if (contactMessage.value.trim().length >= 10) clearFieldError(contactMessage, 'error-contact-message');
  });

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    if (!contactName.value.trim() || contactName.value.trim().length < 2) {
      setFieldError(contactName, 'error-contact-name', 'Please enter your full name (at least 2 characters).');
      isValid = false;
    } else {
      clearFieldError(contactName, 'error-contact-name');
    }

    if (!validateEmail(contactEmail.value.trim())) {
      setFieldError(contactEmail, 'error-contact-email', 'Please provide a valid email address.');
      isValid = false;
    } else {
      clearFieldError(contactEmail, 'error-contact-email');
    }

    if (!validatePhone(contactPhone.value)) {
      setFieldError(contactPhone, 'error-contact-phone', 'Please provide a valid phone number (10 digits).');
      isValid = false;
    } else {
      clearFieldError(contactPhone, 'error-contact-phone');
    }

    if (!contactMessage.value.trim() || contactMessage.value.trim().length < 10) {
      setFieldError(contactMessage, 'error-contact-message', 'Please write a message with at least 10 characters.');
      isValid = false;
    } else {
      clearFieldError(contactMessage, 'error-contact-message');
    }

    if (!isValid) {
      showToast('Validation Error', 'Please check highlighted fields and fix errors.', 'error');
      return;
    }

    const originalText = contactSubmitBtn.innerHTML;
    contactSubmitBtn.disabled = true;
    contactSubmitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Sending Message...
    `;

    setTimeout(() => {
      contactSubmitBtn.disabled = false;
      contactSubmitBtn.innerHTML = originalText;
      const userName = contactName.value.trim();
      const userProgram = contactProgram.value;
      contactForm.reset();
      
      showToast(
        `Message Sent Successfully! 🔥`,
        `Thank you ${userName}. We have received your inquiry for ${userProgram}. A senior fitness counselor from Pune will reach out to you within 2 hours.`,
        'success'
      );
    }, 1000);
  });

  // Newsletter subscribe
  const newsletterForm = document.getElementById('newsletter-form');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email')?.value;
    if (validateEmail(email)) {
      showToast('Subscribed to Apex Insider! 💌', 'You will receive weekly elite workout splits, macro recipes, and special member perks.', 'success');
      newsletterForm.reset();
    } else {
      showToast('Invalid Email', 'Please enter a valid email address.', 'error');
    }
  });

});
