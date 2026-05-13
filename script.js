// ================================================
// Mangalam HDPE Pipes - script.js
// ================================================


// ------------------------------------------------
// 1. STICKY HEADER
// Shows when user scrolls past the hero section
// ------------------------------------------------

var stickyHeader = document.getElementById('stickyHeader');
var heroSection = document.getElementById('heroSection');

window.addEventListener('scroll', function() {
  // Get how far down the hero section ends
  var heroBottom = heroSection.offsetTop + heroSection.offsetHeight;

  if (window.scrollY > heroBottom) {
    // Add class to slide header down
    stickyHeader.classList.add('show');
  } else {
    // Remove class to slide header back up
    stickyHeader.classList.remove('show');
  }
});


// ------------------------------------------------
// 2. MOBILE MENU TOGGLE
// ------------------------------------------------

var mobileToggle = document.getElementById('mobileToggle');
var mobileMenu = document.getElementById('mobileMenu');

mobileToggle.addEventListener('click', function() {
  if (mobileMenu.classList.contains('open')) {
    mobileMenu.classList.remove('open');
  } else {
    mobileMenu.classList.add('open');
  }
});


// ------------------------------------------------
// 3. PRODUCT CAROUSEL THUMBNAILS
// Clicking a thumbnail jumps to that slide
// ------------------------------------------------

function goSlide(index) {
  // Get the Bootstrap carousel instance
  var carousel = document.getElementById('productCarousel');
  var bsCarousel = bootstrap.Carousel.getOrCreateInstance(carousel);
  bsCarousel.to(index);

  // Update active thumb style
  var thumbs = document.querySelectorAll('.thumb');
  thumbs.forEach(function(t) {
    t.classList.remove('active');
  });
  thumbs[index].classList.add('active');
}

// Also update thumbs when carousel slides automatically
document.getElementById('productCarousel').addEventListener('slid.bs.carousel', function(e) {
  var thumbs = document.querySelectorAll('.thumb');
  thumbs.forEach(function(t) {
    t.classList.remove('active');
  });
  // e.to gives the new slide index
  if (thumbs[e.to]) {
    thumbs[e.to].classList.add('active');
  }
});

// Set first thumb as active on load
document.addEventListener('DOMContentLoaded', function() {
  var firstThumb = document.querySelector('.thumb');
  if (firstThumb) {
    firstThumb.classList.add('active');
  }
});


// ------------------------------------------------
// 4. APPLICATIONS HORIZONTAL CAROUSEL
// Prev/Next buttons scroll the app cards row
// ------------------------------------------------

var appTrack = document.getElementById('appTrack');
var appPrev = document.getElementById('appPrev');
var appNext = document.getElementById('appNext');

// How many pixels to scroll each click
var scrollAmount = 340;
var currentOffset = 0;

appNext.addEventListener('click', function() {
  // Get max scrollable distance
  var maxOffset = appTrack.scrollWidth - appTrack.parentElement.clientWidth;
  currentOffset = currentOffset + scrollAmount;

  if (currentOffset > maxOffset) {
    currentOffset = maxOffset;
  }

  appTrack.style.transform = 'translateX(-' + currentOffset + 'px)';
});

appPrev.addEventListener('click', function() {
  currentOffset = currentOffset - scrollAmount;

  if (currentOffset < 0) {
    currentOffset = 0;
  }

  appTrack.style.transform = 'translateX(-' + currentOffset + 'px)';
});


// ------------------------------------------------
// 5. MANUFACTURING PROCESS TABS
// Click a tab to show its panel, hide others
// ------------------------------------------------

function switchTab(clickedBtn, panelIndex) {
  // Remove active from all tab buttons
  var allTabs = document.querySelectorAll('.process-tab');
  allTabs.forEach(function(tab) {
    tab.classList.remove('active');
  });

  // Add active to clicked button
  clickedBtn.classList.add('active');

  // Hide all panels
  var allPanels = document.querySelectorAll('.process-panel');
  allPanels.forEach(function(panel) {
    panel.classList.remove('active');
  });

  // Show the matching panel
  var targetPanel = document.getElementById('panel' + panelIndex);
  if (targetPanel) {
    targetPanel.classList.add('active');
  }
}
