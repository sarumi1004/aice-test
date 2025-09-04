// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function () {
  // Initialize all components
  initCalendar();
  initSmoothScrolling();
  initAnimations();
  initFullscreenMenu();
  initFloatingActions();
  initFormHandlers();
  initExamInfoPanel();
  initLogoClick();
  initHeroPagination();
});

// Calendar Component
function initCalendar() {
  // Calendar is now statically rendered in HTML for better performance
  // Add event listeners for calendar navigation and interactions
  const prevBtn = document.querySelector('.nav-btn.prev');
  const nextBtn = document.querySelector('.nav-btn.next');
  const calendarDays = document.querySelectorAll('.calendar-day[data-date]');

  // Highlight today's date
  highlightToday();

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      // Navigate to previous month
      navigateCalendar(-1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      // Navigate to next month
      navigateCalendar(1);
    });
  }

  // Add click handlers for calendar days
  calendarDays.forEach((day) => {
    day.addEventListener('click', () => {
      const date = day.getAttribute('data-date');
      handleDateClick(date, day);
    });
  });

  // Add toggle functionality
  const filterToggle = document.querySelector('.filter-toggle');
  if (filterToggle) {
    filterToggle.addEventListener('click', () => {
      const toggleCircle = filterToggle.querySelector('.toggle-circle');
      const isActive = filterToggle.classList.contains('active');

      if (isActive) {
        filterToggle.classList.remove('active');
        toggleCircle.style.transform = 'translateX(0)';
      } else {
        filterToggle.classList.add('active');
        toggleCircle.style.transform = 'translateX(8px)';
      }

      // Filter calendar events based on toggle state
      filterCalendarEvents(!isActive);
    });
  }
}

function navigateCalendar(direction) {
  // Get current month/year
  const yearElement = document.querySelector('.year');
  const monthElement = document.querySelector('.month');

  if (!yearElement || !monthElement) return;

  const currentYear = parseInt(yearElement.textContent);
  const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
  const currentMonthIndex = monthNames.indexOf(monthElement.textContent);

  let newMonth = currentMonthIndex + direction;
  let newYear = currentYear;

  if (newMonth < 0) {
    newMonth = 11;
    newYear--;
  } else if (newMonth > 11) {
    newMonth = 0;
    newYear++;
  }

  // Update display
  yearElement.textContent = `${newYear}년`;
  monthElement.textContent = monthNames[newMonth];

  // Show notification
  showNotification(`${newYear}년 ${monthNames[newMonth]} 달력으로 이동했습니다.`);

  // Re-highlight today's date after navigation
  setTimeout(() => {
    highlightToday();
  }, 100);
}

function highlightToday() {
  const today = new Date();
  const todayDate = today.getDate();
  const currentMonth = today.getMonth(); // 0-based (0 = January)
  const currentYear = today.getFullYear();

  // Remove existing today class
  const existingToday = document.querySelector('.calendar-day.today');
  if (existingToday) {
    existingToday.classList.remove('today');
  }

  // Get current displayed month/year from UI
  const yearElement = document.querySelector('.year');
  const monthElement = document.querySelector('.month');

  if (!yearElement || !monthElement) return;

  const displayYear = parseInt(yearElement.textContent);
  const monthNames = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
  const displayMonth = monthNames.indexOf(monthElement.textContent);

  // Only highlight today if we're viewing the current month and year
  if (displayYear === currentYear && displayMonth === currentMonth) {
    const calendarDays = document.querySelectorAll('.calendar-day[data-date]');
    calendarDays.forEach((day) => {
      const dayDate = parseInt(day.getAttribute('data-date'));

      if (dayDate === todayDate) {
        day.classList.add('today');
      }
    });
  }
}

function handleDateClick(date, dayElement) {
  // Remove previous selection
  document.querySelectorAll('.calendar-day.selected').forEach((day) => {
    day.classList.remove('selected');
  });

  // Add selection to clicked day
  dayElement.classList.add('selected');

  // Check if it's an exam day
  if (dayElement.classList.contains('exam-day')) {
    const hasReceptionBadge = dayElement.querySelector('.status-badge.reception');
    const hasExamBadge = dayElement.querySelector('.status-badge.exam');

    if (hasReceptionBadge) {
      showNotification(`${date}일 - 시험 접수 가능한 날입니다.`);
    } else if (hasExamBadge) {
      showNotification(`${date}일 - 시험일입니다.`);
    }
  } else if (dayElement.classList.contains('deadline')) {
    showNotification(`${date}일 - 접수 마감일입니다.`);
  } else {
    showNotification(`${date}일을 선택했습니다.`);
  }
}

function filterCalendarEvents(showBasicOnly) {
  const examDays = document.querySelectorAll('.calendar-day.exam-day');
  const deadlineDays = document.querySelectorAll('.calendar-day.deadline');

  if (showBasicOnly) {
    // Show only Basic level events
    examDays.forEach((day) => {
      day.style.opacity = '1';
    });
    showNotification('Basic 시험 일정만 표시합니다.');
  } else {
    // Show all events
    examDays.forEach((day) => {
      day.style.opacity = '1';
    });
    deadlineDays.forEach((day) => {
      day.style.opacity = '1';
    });
    showNotification('모든 시험 일정을 표시합니다.');
  }
}

// Smooth Scrolling
function initSmoothScrolling() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const headerHeight = 70;
        const targetPosition = targetElement.offsetTop - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth',
        });
      }
    });
  });
}

// Animations
function initAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animatedElements = document.querySelectorAll('.service-card, .exam-card, .help-card, .notice-item');
  animatedElements.forEach((el) => observer.observe(el));
}

// Fullscreen Menu
function initFullscreenMenu() {
  const menuBtn = document.querySelector('.icon-menu');
  const fullscreenMenu = document.querySelector('#fullscreenMenu');
  const closeBtn = document.querySelector('#fullscreenCloseBtn');
  const body = document.body;

  if (menuBtn && fullscreenMenu) {
    menuBtn.addEventListener('click', () => {
      const isActive = fullscreenMenu.classList.contains('active');

      if (isActive) {
        // 메뉴 닫기
        fullscreenMenu.classList.remove('active');
        menuBtn.classList.remove('active');
        body.style.overflow = '';
      } else {
        // 메뉴 열기
        fullscreenMenu.classList.add('active');
        menuBtn.classList.add('active');
        body.style.overflow = 'hidden';
      }
    });

    // X 버튼으로 메뉴 닫기
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        fullscreenMenu.classList.remove('active');
        menuBtn.classList.remove('active');
        body.style.overflow = '';
      });
    }

    // ESC 키로 메뉴 닫기
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && fullscreenMenu.classList.contains('active')) {
        fullscreenMenu.classList.remove('active');
        menuBtn.classList.remove('active');
        body.style.overflow = '';
      }
    });

    // 메뉴 배경 클릭시 닫기
    fullscreenMenu.addEventListener('click', (e) => {
      if (e.target === fullscreenMenu) {
        fullscreenMenu.classList.remove('active');
        menuBtn.classList.remove('active');
        body.style.overflow = '';
      }
    });
  }
}

// Logo Click Handler
function initLogoClick() {
  const logoLink = document.querySelector('#logoLink');

  if (logoLink) {
    logoLink.addEventListener('click', function (e) {
      e.preventDefault();

      // 부드럽게 맨 위로 스크롤
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });
  }
}

// Hero Pagination
function initHeroPagination() {
  const prevBtn = document.querySelector('.nav-dot.prev-btn');
  const pauseBtn = document.querySelector('.nav-dot.pause-btn');
  const nextBtn = document.querySelector('.nav-dot.next-btn');
  const currentPageElement = document.querySelector('.current-page');
  const progressFill = document.querySelector('.content-pagination .progress-fill');

  let currentPage = 1; // 첫 번째 페이지부터 시작
  const totalPages = 3; // 총 3개 배너
  let isPaused = false;
  let autoPlayInterval = null;
  let animationId = null; // 애니메이션 ID 추가

  // 초기 배경색 설정
  setInitialBackground();

  // 자동 재생 시작
  startAutoPlay();

  // 스와이프 기능 초기화
  initSwipeGestures();

  // 새로운 인디케이터 클릭 이벤트 추가
  initIndicatorDots();

  // 새로운 인디케이터 기능 구현
  function initIndicatorDots() {
    const indicatorDots = document.querySelectorAll('.indicator-dot');

    indicatorDots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        const targetPage = index + 1;
        if (targetPage !== currentPage) {
          currentPage = targetPage;
          updatePageDisplay();
          animatePageChange(currentPage);
          resetProgressAnimation();
          showNotification(`${targetPage}번 배너로 이동했습니다.`);
        }
      });
    });
  }

  // 스와이프 기능 구현
  function initSwipeGestures() {
    const bannerContainer = document.querySelector('.banner-container');
    if (!bannerContainer) return;

    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    let isSwipe = false;
    let isDragging = false;

    // 터치 시작
    bannerContainer.addEventListener(
      'touchstart',
      function (e) {
        const touch = e.touches[0];
        startX = touch.clientX;
        startY = touch.clientY;
        isSwipe = false;
      },
      { passive: true }
    );

    // 터치 이동
    bannerContainer.addEventListener(
      'touchmove',
      function (e) {
        if (!e.touches[0]) return;

        const touch = e.touches[0];
        endX = touch.clientX;
        endY = touch.clientY;

        // 수평 스와이프인지 확인 (세로 스크롤 방지)
        const deltaX = Math.abs(endX - startX);
        const deltaY = Math.abs(endY - startY);

        if (deltaX > deltaY && deltaX > 10) {
          isSwipe = true;
          e.preventDefault(); // 세로 스크롤 방지
        }
      },
      { passive: false }
    );

    // 터치 종료
    bannerContainer.addEventListener(
      'touchend',
      function (e) {
        if (!isSwipe) return;

        const deltaX = endX - startX;
        const minSwipeDistance = 50; // 최소 스와이프 거리

        if (Math.abs(deltaX) > minSwipeDistance) {
          if (deltaX > 0) {
            // 오른쪽 스와이프 - 이전 페이지
            if (currentPage > 1) {
              currentPage--;
            } else {
              currentPage = totalPages; // 마지막 페이지로 순환
            }
            updatePageDisplay();
            animatePageChange(currentPage);
            resetProgressAnimation();
            showNotification('이전 페이지로 이동했습니다.');
          } else {
            // 왼쪽 스와이프 - 다음 페이지
            if (currentPage < totalPages) {
              currentPage++;
            } else {
              currentPage = 1; // 첫 번째 페이지로 순환
            }
            updatePageDisplay();
            animatePageChange(currentPage);
            resetProgressAnimation();
            showNotification('다음 페이지로 이동했습니다.');
          }
        }
      },
      { passive: true }
    );

    // === 마우스 이벤트 (데스크톱) ===
    // 스와이프 처리 공통 함수
    function handleSwipeEnd() {
      if (!isSwipe) return;

      const deltaX = endX - startX;
      const minSwipeDistance = 50; // 최소 스와이프 거리

      if (Math.abs(deltaX) > minSwipeDistance) {
        if (deltaX > 0) {
          // 오른쪽 스와이프 - 이전 페이지
          if (currentPage > 1) {
            currentPage--;
          } else {
            currentPage = totalPages; // 마지막 페이지로 순환
          }
          updatePageDisplay();
          animatePageChange(currentPage);
          resetProgressAnimation();
          showNotification('이전 페이지로 이동했습니다.');
        } else {
          // 왼쪽 스와이프 - 다음 페이지
          if (currentPage < totalPages) {
            currentPage++;
          } else {
            currentPage = 1; // 첫 번째 페이지로 순환
          }
          updatePageDisplay();
          animatePageChange(currentPage);
          resetProgressAnimation();
          showNotification('다음 페이지로 이동했습니다.');
        }
      }
    }

    // 마우스 다운
    bannerContainer.addEventListener('mousedown', function (e) {
      startX = e.clientX;
      startY = e.clientY;
      isSwipe = false;
      isDragging = true;
      bannerContainer.style.cursor = 'grabbing';
      e.preventDefault(); // 텍스트 선택 방지
    });

    // 마우스 이동
    bannerContainer.addEventListener('mousemove', function (e) {
      if (!isDragging) return;

      endX = e.clientX;
      endY = e.clientY;

      // 수평 드래그인지 확인
      const deltaX = Math.abs(endX - startX);
      const deltaY = Math.abs(endY - startY);

      if (deltaX > deltaY && deltaX > 10) {
        isSwipe = true;
      }
    });

    // 마우스 업
    bannerContainer.addEventListener('mouseup', function (e) {
      if (isDragging) {
        handleSwipeEnd();
        isDragging = false;
        bannerContainer.style.cursor = 'grab';
      }
    });

    // 마우스가 영역을 벗어날 때
    bannerContainer.addEventListener('mouseleave', function (e) {
      if (isDragging) {
        handleSwipeEnd();
        isDragging = false;
        bannerContainer.style.cursor = 'grab';
      }
    });

    // 기본 커서 설정
    bannerContainer.style.cursor = 'grab';
  }

  // 진행바 리셋 함수 (스와이프용)
  function resetProgressAnimation() {
    // 기존 애니메이션 완전 중단
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }

    if (!isPaused) {
      const progressFill = document.querySelector('.progress-fill');
      if (progressFill) {
        // 진행바 즉시 0%로 리셋
        progressFill.style.transition = 'none';
        progressFill.style.width = '0%';

        // 1초 후 새로운 자동 재생 시작 (사용자가 스와이프한 후 잠깐 쉬는 시간)
        setTimeout(() => {
          if (!isPaused) {
            startAutoPlay();
          }
        }, 1000);
      }
    }
  }

  // 초기 배경색 설정 함수
  function setInitialBackground() {
    const activeSlide = document.querySelector('.banner-slide.active');
    if (activeSlide) {
      const bgColor = activeSlide.getAttribute('data-bg-color') || '#1c53b5';
      const mainImage = activeSlide.querySelector('.main-image');
      const paginationExtra = document.querySelector('.pagination-extra');
      const extraBoxSvg = document.querySelector('.extra-box svg path');

      // 초기 로드 시에는 즉시 설정
      if (mainImage) {
        mainImage.style.transition = 'none';
        mainImage.style.backgroundColor = bgColor;
      }
      if (paginationExtra) {
        paginationExtra.style.transition = 'none';
        paginationExtra.style.backgroundColor = bgColor;
      }
      if (extraBoxSvg) {
        extraBoxSvg.style.transition = 'none';
        extraBoxSvg.setAttribute('fill', bgColor);
      }
    }
  }

  // 이전 버튼 클릭
  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      if (currentPage > 1) {
        currentPage--;
      } else {
        currentPage = totalPages; // 마지막 페이지로 순환
      }
      updatePageDisplay();
      animatePageChange(currentPage);
      // 진행바 리셋 및 재시작
      if (!isPaused) {
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
          progressFill.style.transition = 'none';
          progressFill.style.width = '0%';
          requestAnimationFrame(() => {
            progressFill.style.transition = 'width 0.1s linear';
            startProgressAnimation();
          });
        }
      }
      showNotification('이전 페이지로 이동했습니다.');
    });
  }

  // 일시정지/재생 버튼 클릭
  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () {
      isPaused = !isPaused;

      if (isPaused) {
        // 일시정지
        pauseBtn.classList.add('active');
        pauseBtn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
          </svg>
        `;
        pauseBtn.title = '재생';
        showNotification('자동 재생이 일시정지되었습니다.');
      } else {
        // 재생
        pauseBtn.classList.remove('active');
        pauseBtn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M6 4H10V20H6V4ZM14 4H18V20H14V4Z" fill="currentColor"/>
          </svg>
        `;
        pauseBtn.title = '일시정지';
        startProgressAnimation();
        showNotification('자동 재생을 시작합니다.');
      }
    });
  }

  // 다음 버튼 클릭
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      if (currentPage < totalPages) {
        currentPage++;
      } else {
        currentPage = 1; // 첫 번째 페이지로 순환
      }
      updatePageDisplay();
      animatePageChange(currentPage);
      // 진행바 리셋 및 재시작
      if (!isPaused) {
        const progressFill = document.querySelector('.progress-fill');
        if (progressFill) {
          progressFill.style.transition = 'none';
          progressFill.style.width = '0%';
          requestAnimationFrame(() => {
            progressFill.style.transition = 'width 0.1s linear';
            startProgressAnimation();
          });
        }
      }
      showNotification('다음 페이지로 이동했습니다.');
    });
  }

  function updatePageDisplay() {
    if (currentPageElement) {
      currentPageElement.textContent = String(currentPage).padStart(2, '0');
    }

    // 새로운 인디케이터 업데이트
    const indicatorDots = document.querySelectorAll('.indicator-dot');
    indicatorDots.forEach((dot, index) => {
      if (index + 1 === currentPage) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function startAutoPlay() {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
    }

    // 진행바 애니메이션 시작
    startProgressAnimation();
  }

  function startProgressAnimation() {
    const progressFill = document.querySelector('.progress-fill');
    if (!progressFill) return;

    // 기존 애니메이션 중단
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }

    // 진행바 초기화
    progressFill.style.width = '0%';

    // 5초 동안 0%에서 100%로 애니메이션
    const duration = 5000; // 5초
    const startTime = Date.now();

    function animateProgress() {
      if (isPaused) return; // 일시정지 상태면 중단

      const elapsed = Date.now() - startTime;
      const progress = Math.min((elapsed / duration) * 100, 100);

      progressFill.style.width = `${progress}%`;

      if (progress < 100 && !isPaused) {
        animationId = requestAnimationFrame(animateProgress);
      } else if (progress >= 100 && !isPaused) {
        // 100% 도달 시 다음 페이지로 이동
        if (currentPage < totalPages) {
          currentPage++;
        } else {
          currentPage = 1; // 처음으로 돌아가기
        }
        updatePageDisplay();
        animatePageChange(currentPage);

        // 진행바를 즉시 0%로 리셋하고 다음 애니메이션 시작
        progressFill.style.transition = 'none';
        progressFill.style.width = '0%';

        // 다음 프레임에서 애니메이션 재시작
        animationId = requestAnimationFrame(() => {
          if (!isPaused) {
            progressFill.style.transition = 'width 0.1s linear';
            startProgressAnimation();
          }
        });
      }
    }

    animationId = requestAnimationFrame(animateProgress);
  }

  function stopAutoPlay() {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
      autoPlayInterval = null;
    }
  }
}

function animatePageChange(pageNumber) {
  const bannerSlides = document.querySelectorAll('.banner-slide');
  const currentSlide = document.querySelector(`.banner-slide[data-slide="${pageNumber}"]`);

  if (bannerSlides.length > 0 && currentSlide) {
    // 배경색 가져오기
    const bgColor = currentSlide.getAttribute('data-bg-color') || '#1c53b5';

    // 현재 활성화된 배너 숨기기
    const activeSlide = document.querySelector('.banner-slide.active');
    if (activeSlide) {
      activeSlide.classList.remove('active');
    }

    // 새 배너 표시
    currentSlide.classList.add('active');

    // 배경색 한번에 모두 변경
    const mainImage = currentSlide.querySelector('.main-image');
    const paginationExtra = document.querySelector('.pagination-extra');
    const extraBoxSvg = document.querySelector('.extra-box svg path');

    if (mainImage) {
      mainImage.style.transition = 'none';
      mainImage.style.backgroundColor = bgColor;
    }
    if (paginationExtra) {
      paginationExtra.style.transition = 'none';
      paginationExtra.style.backgroundColor = bgColor;
    }
    if (extraBoxSvg) {
      extraBoxSvg.style.transition = 'none';
      extraBoxSvg.setAttribute('fill', bgColor);
    }

    showNotification(`배너 ${pageNumber}로 이동했습니다.`);
  }
}

// Floating Actions
function initFloatingActions() {
  const floatingBtns = document.querySelectorAll('.floating-btn');

  floatingBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      const action = this.textContent.trim();

      switch (action) {
        case '시험접수':
          window.open('/exam-apply', '_blank');
          break;
        case '챗봇':
          openChatbot();
          break;
        case 'FAQ':
          window.location.href = '/faq';
          break;
        case '다운로드':
          downloadApp();
          break;
      }
    });
  });
}

// Form Handlers
function initFormHandlers() {
  // Social login buttons
  const socialBtns = document.querySelectorAll('.social-btn');

  socialBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      const provider = this.classList.contains('kakao') ? 'kakao' : this.classList.contains('google') ? 'google' : this.classList.contains('naver') ? 'naver' : 'unknown';

      handleSocialLogin(provider);
    });
  });

  // Email login button
  const emailLoginBtn = document.querySelector('.email-login-btn');
  if (emailLoginBtn) {
    emailLoginBtn.addEventListener('click', () => {
      window.location.href = '/login';
    });
  }

  // Apply buttons
  const applyBtns = document.querySelectorAll('.apply-btn');
  applyBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      const examCard = this.closest('.exam-card');
      const examDate = examCard.querySelector('.date').textContent;
      applyForExam(examDate);
    });
  });

  // Location buttons
  const locationBtns = document.querySelectorAll('.location-btn');
  locationBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      showLocationInfo();
    });
  });
}

// Utility Functions
function handleSocialLogin(provider) {
  console.log(`Logging in with ${provider}`);
  // Implement social login logic here
  showNotification(`${provider} 로그인을 시도합니다.`);
}

function applyForExam(examDate) {
  console.log(`Applying for exam on ${examDate}`);
  showNotification(`${examDate} 시험에 접수합니다.`);

  // Simulate loading
  const btn = event.target;
  const originalText = btn.textContent;
  btn.textContent = '접수 중...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
    showNotification('시험 접수가 완료되었습니다!');
  }, 2000);
}

function showLocationInfo() {
  showNotification('고시장 위치 정보를 확인합니다.');
  // Implement location info modal
}

function openChatbot() {
  showNotification('챗봇을 시작합니다.');
  // Implement chatbot functionality
}

function downloadApp() {
  // showNotification('앱 다운로드를 시작합니다.');
  // Implement app download
}

function showNotification(message) {
  // Notification is disabled but function exists for compatibility
  // console.log('Notification:', message); // Uncomment for debugging
  return;
}

// Exam Info Panel (Frame 1707485925) Functions
function initExamInfoPanel() {
  // Tab switching functionality
  const examTabs = document.querySelectorAll('.exam-tab');

  examTabs.forEach((tab) => {
    tab.addEventListener('click', function () {
      // Remove active class from all tabs
      examTabs.forEach((t) => t.classList.remove('active'));

      // Add active class to clicked tab
      this.classList.add('active');

      // Get tab text and show notification
      const tabText = this.querySelector('.tab-text').textContent;
      // showNotification(`${tabText} 탭으로 전환했습니다.`);
    });
  });

  // Navigation buttons
  const navBtns = document.querySelectorAll('.nav-btn');

  navBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      if (this.classList.contains('prev-btn')) {
        // showNotification('이전 시험 정보로 이동합니다.');
      } else if (this.classList.contains('next-btn')) {
        // showNotification('다음 시험 정보로 이동합니다.');
      } else if (this.classList.contains('dots-btn')) {
        // showNotification('더 많은 옵션을 표시합니다.');
      }
    });
  });

  // Panel action buttons
  const panelActionBtns = document.querySelectorAll('.panel-action-btn');

  panelActionBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      if (this.classList.contains('secondary')) {
        showLocationInfo();
      } else if (this.classList.contains('primary')) {
        applyForExam('2025년 8월 23일');
      }
    });
  });

  // Progress indicator animation
  animateProgressBar();
}

function animateProgressBar() {
  const progressFill = document.querySelector('.progress-fill');

  if (progressFill) {
    // Animate progress bar on page load
    setTimeout(() => {
      progressFill.style.transition = 'width 1.5s ease-out';
      progressFill.style.width = '44px';
    }, 1000);
  }
}

// Update exam info panel with new data
function updateExamInfo(examData) {
  const locationElement = document.querySelector('.exam-location');
  const scheduleItems = document.querySelectorAll('.schedule-value');

  if (locationElement && examData.location) {
    locationElement.textContent = examData.location;
  }

  if (scheduleItems.length >= 2 && examData.schedule) {
    scheduleItems[0].textContent = examData.schedule.reception;
    scheduleItems[1].textContent = examData.schedule.exam;
  }

  // Update progress
  const progressText = document.querySelector('.progress-text');
  const progressFill = document.querySelector('.progress-fill');

  if (progressText && examData.progress) {
    progressText.textContent = examData.progress.text;
  }

  if (progressFill && examData.progress) {
    const fillWidth = (examData.progress.current / examData.progress.total) * 100;
    progressFill.style.width = `${fillWidth}px`;
  }
}

// Header scroll effect
window.addEventListener('scroll', function () {
  const header = document.querySelector('.header');
  if (window.scrollY > 100) {
    header.style.background = 'rgba(255, 255, 255, 0.95)';
    header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
  } else {
    header.style.background = 'rgba(255, 255, 255, 0.8)';
    header.style.boxShadow = 'none';
  }
});

// Service card hover effects - DISABLED
// document.addEventListener('DOMContentLoaded', function () {
//   const serviceCards = document.querySelectorAll('.service-card');
//
//   serviceCards.forEach((card) => {
//     card.addEventListener('mouseenter', function () {
//       this.style.transform = 'translateY(-10px) scale(1.02)';
//     });
//
//     card.addEventListener('mouseleave', function () {
//       this.style.transform = 'translateY(0) scale(1)';
//     });
//   });
// });

// Exam card interactions
document.addEventListener('DOMContentLoaded', function () {
  const examCards = document.querySelectorAll('.exam-card');

  examCards.forEach((card) => {
    card.addEventListener('click', function (e) {
      // Don't trigger if clicking on buttons
      if (e.target.tagName === 'BUTTON') return;

      // Show exam details modal
      const examDate = this.querySelector('.date').textContent;
      showExamDetails(examDate);
    });
  });

  // Exam cards sliding functionality
  initExamCardsSliding();
});

function showExamDetails(examDate) {
  console.log(`Showing details for exam on ${examDate}`);
  // Implement exam details modal
}

// Exam Cards Sliding Function (FIXED: totalCards from DOM, gap-aware sliding)
function initExamCardsSliding() {
  const examCards = document.querySelector('.exam-cards');
  const container = document.querySelector('.exam-cards-container');
  const navDotsContainer = document.querySelector('.exam-nav-dots');

  if (!examCards || !container || !navDotsContainer) return;

  let currentSlide = 0;

  // ★ 총 카드 수를 DOM에서 계산
  const totalCards = examCards.querySelectorAll('.exam-card').length;

  // 반응형에 따른 카드 수 계산
  function getCardsPerSlide() {
    const containerWidth = container.clientWidth;
    if (containerWidth <= 768) return 2; // 768px: 2개
    if (containerWidth <= 1200) return 3; // 1200px: 3개
    return 4; // 데스크톱: 4개
  }

  // 동적 값 계산 (gap 포함)
  function calculateValues() {
    const cardsPerSlide = getCardsPerSlide();
    const totalSlides = Math.ceil(totalCards / cardsPerSlide);
    const containerWidth = container.clientWidth;

    // CSS gap 픽셀값 계산
    const styles = getComputedStyle(examCards);
    const gap = parseFloat(styles.gap || styles.columnGap || styles.rowGap || '0') || 0;

    const slideWidth = containerWidth; // 한 화면(부모 폭)

    return { cardsPerSlide, totalSlides, containerWidth, slideWidth, gap };
  }

  // 네비게이션 닷 업데이트 (동적 생성)
  function updateNavigationDots() {
    const { totalSlides } = calculateValues();
    navDotsContainer.innerHTML = '';

    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('div');
      dot.classList.add('nav-dot');
      if (i === currentSlide) dot.classList.add('active');
      navDotsContainer.appendChild(dot);

      dot.addEventListener('click', () => {
        goToSlide(i);
      });
    }
  }

  // 초기 닷 생성
  updateNavigationDots();

  function goToSlide(slideIndex) {
    const { totalSlides, slideWidth, gap } = calculateValues();
    if (slideIndex < 0 || slideIndex >= totalSlides) return;

    currentSlide = slideIndex;

    // ★ gap까지 포함해서 슬라이드 이동량 계산
    const translateX = -(slideIndex * (slideWidth + gap));
    examCards.style.transform = `translateX(${translateX}px)`;

    // Update active dot
    const navDots = document.querySelectorAll('.exam-nav-dots .nav-dot');
    navDots.forEach((dot, index) => {
      dot.classList.toggle('active', index === slideIndex);
    });
  }

  // Swipe functionality (mouse & touch)
  let startX = 0;
  let currentX = 0;
  let isDragging = false;

  examCards.addEventListener('mousedown', (e) => {
    startX = e.clientX;
    currentX = startX;
    isDragging = true;
    examCards.style.cursor = 'grabbing';
  });

  examCards.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    const { totalSlides, slideWidth, gap } = calculateValues();
    currentX = e.clientX;
    const diff = currentX - startX;
    const translateX = -currentSlide * (slideWidth + gap) + diff;

    // 제한된 범위 내에서만 드래그
    const maxLeft = -(totalSlides - 1) * (slideWidth + gap);
    if (translateX <= 0 && translateX >= maxLeft) {
      examCards.style.transform = `translateX(${translateX}px)`;
    }
  });

  examCards.addEventListener('mouseup', () => {
    if (!isDragging) return;

    const { totalSlides, slideWidth, gap } = calculateValues();
    isDragging = false;
    examCards.style.cursor = 'grab';

    const diff = currentX - startX;
    const threshold = (slideWidth + gap) / 3; // ★ gap 반영

    if (Math.abs(diff) > threshold) {
      if (diff > 0 && currentSlide > 0) {
        // 오른쪽으로 스와이프 - 이전 페이지
        goToSlide(currentSlide - 1);
      } else if (diff < 0 && currentSlide < totalSlides - 1) {
        // 왼쪽으로 스와이프 - 다음 페이지
        goToSlide(currentSlide + 1);
      } else {
        // 원래 위치로 복원
        goToSlide(currentSlide);
      }
    } else {
      // 원래 위치로 복원
      goToSlide(currentSlide);
    }
  });

  examCards.addEventListener('mouseleave', () => {
    if (isDragging) {
      isDragging = false;
      examCards.style.cursor = 'grab';
      goToSlide(currentSlide); // 원래 위치로 복원
    }
  });

  // Touch events for mobile
  examCards.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    currentX = startX;
    isDragging = true;
  });

  examCards.addEventListener('touchmove', (e) => {
    if (!isDragging) return;

    const { totalSlides, slideWidth, gap } = calculateValues();
    currentX = e.touches[0].clientX;
    const diff = currentX - startX;
    const translateX = -currentSlide * (slideWidth + gap) + diff;

    // 제한된 범위 내에서만 드래그
    const maxLeft = -(totalSlides - 1) * (slideWidth + gap);
    if (translateX <= 0 && translateX >= maxLeft) {
      examCards.style.transform = `translateX(${translateX}px)`;
    }
  });

  examCards.addEventListener('touchend', () => {
    if (!isDragging) return;

    const { totalSlides, slideWidth, gap } = calculateValues();
    isDragging = false;

    const diff = currentX - startX;
    const threshold = (slideWidth + gap) / 3; // ★ gap 반영

    if (Math.abs(diff) > threshold) {
      if (diff > 0 && currentSlide > 0) {
        goToSlide(currentSlide - 1);
      } else if (diff < 0 && currentSlide < totalSlides - 1) {
        goToSlide(currentSlide + 1);
      } else {
        goToSlide(currentSlide);
      }
    } else {
      goToSlide(currentSlide);
    }
  });

  // 윈도우 리사이즈 시 재계산
  window.addEventListener('resize', () => {
    updateNavigationDots();
    // 현재 슬라이드가 새로운 총 페이지 수를 넘어가면 마지막 페이지로 이동
    const { totalSlides } = calculateValues();
    if (currentSlide >= totalSlides) {
      currentSlide = totalSlides - 1;
    }
    goToSlide(currentSlide);
  });

  // Initialize first slide
  goToSlide(0);
}

// Filter functionality - REMOVED
// document.addEventListener('DOMContentLoaded', function () {
//   const filterDropdown = document.querySelector('.filter-dropdown');
//   const dropdownArrow = document.querySelector('.dropdown-arrow');
//
//   if (filterDropdown) {
//     filterDropdown.addEventListener('click', function () {
//       // Toggle dropdown
//       this.classList.toggle('active');
//       dropdownArrow.style.transform = this.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
//     });
//   }
// });

// Search functionality (if needed)
function initSearch() {
  const searchInput = document.querySelector('.search-input');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      const query = this.value.toLowerCase();
      // Implement search logic
      console.log('Searching for:', query);
    });
  }
}

// Accessibility improvements
document.addEventListener('DOMContentLoaded', function () {
  // Add keyboard navigation
  const focusableElements = document.querySelectorAll('button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])');

  focusableElements.forEach((element) => {
    element.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });

  // Add ARIA labels
  const buttons = document.querySelectorAll('button');
  buttons.forEach((button) => {
    if (!button.getAttribute('aria-label')) {
      button.setAttribute('aria-label', button.textContent.trim());
    }
  });
});

// Performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Optimize scroll events
const optimizedScrollHandler = debounce(function () {
  // Scroll-based animations and effects
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// Error handling
window.addEventListener('error', function (e) {
  console.error('JavaScript error:', e.error);
  // Send error to analytics service
});

// Service Worker registration (for PWA features)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () {
    navigator.serviceWorker
      .register('/sw.js')
      .then(function (registration) {
        console.log('SW registered: ', registration);
      })
      .catch(function (registrationError) {
        console.log('SW registration failed: ', registrationError);
      });
  });
}

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initCalendar,
    initSmoothScrolling,
    initAnimations,
    initFullscreenMenu,
    initFloatingActions,
    initFormHandlers,
    initLogoClick,
    initHeroPagination,
    handleSocialLogin,
    applyForExam,
    showNotification,
  };
}
