(function ($) {
  "use strict";

  /*
  |--------------------------------------------------------------------------
  | Template Name: Kidora
  | Author: ThemeServices
  | Version: 1.0.0
  |--------------------------------------------------------------------------
  |--------------------------------------------------------------------------
  | TABLE OF CONTENTS:
  |--------------------------------------------------------------------------
  |
  | 01. Preloader
  | 02. Mobile Menu
  | 03. Sticky Header
  | 04. Dynamic Background
  | 05. Slick Slider
  | 06. Modal Video
  | 07. Scroll Up
  | 08. Accordian
  | 09. Review
  | 10. Progress Bar
  | 11. Quantity
  | 12. Class Toggle
  | 13. Counter Animation
  | 14. Light Gallery
  | 15. Countdown Function
  | 16. Tabs
  | 17. Price Range Slider
  | 18. List And Grid View
  | 19. Dynamic contact form
  | 20. Smooth Page Scroll
  | 21. AOS Animation
  |
  */

  /*--------------------------------------------------------------
    Scripts initialization
  --------------------------------------------------------------*/
  $.exists = function (selector) {
    return $(selector).length > 0;
  };

  $(window).on("load", function () {
    preloader();
  });
  $(window).on("scroll", function () {
    stickyHeader();
    showScrollUp();
  });

  $(function () {
    mainNav();
    stickyHeader();
    dynamicBackground();
    slickInit();
    modalVideo();
    scrollUp();
    accordian();
    review();
    counterInit();
    quantityInit();
    lightGallery();
    countdownInit();
    tabs();
    progressBar();
    priceRangeInit();
    classToggle();
    listAndGridView();
    smoothScroll();
    aosInit();
    contactRotationInit();

    $(".tom_select").each(function () {
      new TomSelect(this, {
        create: false,
        onDropdownOpen: function (dropdown) {
          dropdown.classList.add("active");
        },
        onDropdownClose: function (dropdown) {
          dropdown.classList.remove("active");
        },
      });
    });
    if ($.exists(".cs_getting_year")) {
      const date = new Date();
      $(".cs_getting_year").text(date.getFullYear());
    }
  });

  /*=============================================================
    01. Preloader
  ===============================================================*/
  function preloader() {
    $(".cs_preloader_in").fadeOut();
    $(".cs_preloader").delay(150).fadeOut("slow");
  }

  /*=============================================================
    02. Mobile Menu
  ===============================================================*/
  function mainNav() {
    $(".cs_nav").append('<span class="cs_menu_toggle"><span></span></span>');
    $(".menu-item-has-children").append(
      '<span class="cs_menu_dropdown_toggle"><span></span></span>'
    );
    $(".cs_menu_toggle").on("click", function () {
      $(this)
        .toggleClass("active")
        .siblings(".cs_nav_list_wrap")
        .toggleClass("active");
      $(".cs_header_top").toggleClass("active");
    });
    $(".cs_menu_dropdown_toggle").on("click", function () {
      $(this).toggleClass("active").siblings("ul").slideToggle();
      $(this).parent().toggleClass("active");
    });
    /* Sidebar Toggle */
    $(".cs_open_sideheader").on("click", function () {
      $(".cs_side_header").addClass("active");
    });
    $(".cs_close, .cs_side_header_overlay").on("click", function () {
      $(".cs_side_header").removeClass("active");
    });
  }

  /*=============================================================
    03. Sticky Header
  ===============================================================*/
  function stickyHeader() {
    var scroll = $(window).scrollTop();
    if (scroll >= 10) {
      $(".cs_sticky_header").addClass("cs_sticky_active");
    } else {
      $(".cs_sticky_header").removeClass("cs_sticky_active");
    }
  }
  /*=============================================================
    04. Dynamic Background
  ===============================================================*/
  function dynamicBackground() {
    $("[data-src]").each(function () {
      var src = $(this).attr("data-src");
      $(this).css({
        "background-image": "url(" + src + ")",
      });
    });
  }
  /*=============================================================
   05. Slick Slider
  ===============================================================*/
  function slickInit() {
    if ($.exists(".cs_slider")) {
      $(".cs_slider").each(function () {
        // Slick Variable
        var $ts = $(this).find(".cs_slider_container");
        var $slickActive = $(this).find(".cs_slider_wrapper");
        // Auto Play
        var autoPlayVar = parseInt($ts.attr("data-autoplay"), 10);
        // Auto Play Time Out
        var autoplaySpdVar = 3000;
        if (autoPlayVar > 1) {
          autoplaySpdVar = autoPlayVar;
          autoPlayVar = 1;
        }
        // Slide Change Speed
        var speedVar = parseInt($ts.attr("data-speed"), 10);
        // Slider Loop
        var loopVar = Boolean(parseInt($ts.attr("data-loop"), 10));
        // Slider Center
        var centerVar = Boolean(parseInt($ts.attr("data-center"), 10));
        // Variable Width
        var variableWidthVar = Boolean(
          parseInt($ts.attr("data-variable-width"), 10)
        );
        // Pagination
        var paginaiton = $(this)
          .find(".cs_pagination")
          .hasClass("cs_pagination");
        // Slide Per View
        var slidesPerView = $ts.attr("data-slides-per-view");
        if (slidesPerView == 1) {
          slidesPerView = 1;
        }
        if (slidesPerView == "responsive") {
          var slidesPerView = parseInt($ts.attr("data-add-slides"), 10) || 1;
          var lgPoint = parseInt($ts.attr("data-lg-slides"), 10) || 1;
          var mdPoint = parseInt($ts.attr("data-md-slides"), 10) || 1;
          var smPoint = parseInt($ts.attr("data-sm-slides"), 10) || 1;
          var xsPoing = parseInt($ts.attr("data-xs-slides"), 10) || 1;
        }
        // Fade Slider
        var fadeVar = parseInt($($ts).attr("data-fade-slide"));
        fadeVar === 1 ? (fadeVar = true) : (fadeVar = false);

        // Slick Active Code
        $slickActive.slick({
          autoplay: autoPlayVar,
          dots: paginaiton,
          centerPadding: "28%",
          speed: speedVar,
          infinite: loopVar,
          autoplaySpeed: autoplaySpdVar,
          centerMode: centerVar,
          fade: fadeVar,
          prevArrow: $(this).find(".cs_left_arrow"),
          nextArrow: $(this).find(".cs_right_arrow"),
          appendDots: $(this).find(".cs_pagination"),
          slidesToShow: slidesPerView,
          variableWidth: variableWidthVar,
          swipeToSlide: true,
          responsive: [
            {
              breakpoint: 1600,
              settings: {
                slidesToShow: lgPoint,
              },
            },
            {
              breakpoint: 1200,
              settings: {
                slidesToShow: mdPoint,
              },
            },
            {
              breakpoint: 992,
              settings: {
                slidesToShow: smPoint,
              },
            },
            {
              breakpoint: 768,
              settings: {
                slidesToShow: xsPoing,
                slidesToScroll: xsPoing,
              },
            },
          ],
        });
      });
    }
  }
  /*=============================================================
    06. Modal Video
  ===============================================================*/
  function modalVideo() {
    if ($.exists(".cs_video_open")) {
      $("body").append(`
        <div class="cs_video_popup">
          <div class="cs_video_popup-overlay"></div>
          <div class="cs_video_popup-content">
            <div class="cs_video_popup-layer"></div>
            <div class="cs_video_popup_container">
              <div class="cs_video_popup-align">
                <div class="embed-responsive embed-responsive-16by9">
                  <iframe class="embed-responsive-item" src="about:blank"></iframe>
                </div>
              </div>
              <div class="cs_video_popup_close"></div>
            </div>
          </div>
        </div>
      `);
      $(document).on("click", ".cs_video_open", function (e) {
        e.preventDefault();
        var video = $(this).attr("href");

        $(".cs_video_popup_container iframe").attr("src", `${video}`);

        $(".cs_video_popup").addClass("active");
      });
      $(".cs_video_popup_close, .cs_video_popup-layer").on(
        "click",
        function (e) {
          $(".cs_video_popup").removeClass("active");
          $("html").removeClass("overflow-hidden");
          $(".cs_video_popup_container iframe").attr("src", "about:blank");
          e.preventDefault();
        }
      );
    }
  }

  /*=============================================================
    07. Scroll Up
  ===============================================================*/
  function scrollUp() {
    $(".cs_scrollup").on("click", function (e) {
      e.preventDefault();
      $("html,body").animate(
        {
          scrollTop: 0,
        },
        0
      );
    });
  }
  /* For Scroll Up */
  function showScrollUp() {
    let scroll = $(window).scrollTop();
    if (scroll >= 350) {
      $(".cs_scrollup").addClass("active");
    } else {
      $(".cs_scrollup").removeClass("active");
    }
  }
  /*=============================================================
    08. Accordian
  ===============================================================*/
  function accordian() {
    $(".cs_accordian").children(".cs_accordian_body").hide();
    $(".cs_accordian.active").children(".cs_accordian_body").show();
    $(".cs_accordian_head").on("click", function () {
      $(this)
        .siblings()
        .slideDown(250)
        .parent(".cs_accordian")
        .siblings()
        .children(".cs_accordian_body")
        .slideUp(250);

      /* Accordian Active Class */
      $(this).parents(".cs_accordian").addClass("active");
      $(this).parent(".cs_accordian").siblings().removeClass("active");
    });
  }

  /*=============================================================
    09. Review
  ===============================================================*/
  function review() {
    $(".cs_rating").each(function () {
      var review = $(this).data("rating");
      var reviewVal = review * 20 + "%";
      $(this).find(".cs_rating_percentage").css("width", reviewVal);
    });
  }
  /*=============================================================
    10. Progress Bar
  ===============================================================*/
  function progressBar() {
    $(".cs_progress").each(function () {
      var progressPercentage = $(this).data("progress") + "%";
      $(this).find(".cs_progress_in").css("width", progressPercentage);
    });
  }

  /*=============================================================
    11. Quantity
  ===============================================================*/
  function quantityInit() {
    $(".cs_quantity_btns").each(function () {
      const countElement = $(this).find(".cs_quantity_input");
      let count = parseInt(countElement.text()) || 1;
      countElement.text(count);

      $(this)
        .find(".cs_increment")
        .on("click", function () {
          count++;
          countElement.text(count);
        });

      $(this)
        .find(".cs_decrement")
        .on("click", function () {
          if (count > 1) {
            count--;
            countElement.text(count);
          }
        });
    });
  }
  /*=============================================================
    12. Class Toggle
  ===============================================================*/
  function classToggle() {
    $(".cs_filter_size_list input").on("click", function () {
      $(this).addClass("active").siblings().removeClass("active");
    });
  }
  /*=============================================================
    13. Counter Animation
  ===============================================================*/
  function counterInit() {
    if ($.exists(".odometer")) {
      $(window).on("scroll", function () {
        function winScrollPosition() {
          var scrollPos = $(window).scrollTop(),
            winHeight = $(window).height();
          var scrollPosition = Math.round(scrollPos + winHeight / 1.2);
          return scrollPosition;
        }

        $(".odometer").each(function () {
          var elemOffset = $(this).offset().top;
          if (elemOffset < winScrollPosition()) {
            $(this).html($(this).data("count-to"));
          }
        });
      });
    }
  }
  /*=============================================================
    14. Light Gallery
  ===============================================================*/
  function lightGallery() {
    $(".cs_lightgallery").each(function () {
      $(this).lightGallery({
        selector: ".cs_lightbox_item",
        subHtmlSelectorRelative: false,
        thumbnail: true,
        mousewheel: true,
      });
    });
  }
  /*=============================================================
    15. Countdown Function
  ==============================================================*/
  function countdownInit() {
    const dateString = $("#countdown").data("target-date");
    const targetDate = new Date(dateString);

    function updateCountdown() {
      const currentDate = new Date();
      const timeDifference = targetDate - currentDate;
      const seconds = Math.floor(timeDifference / 1000) % 60;
      const minutes = Math.floor(timeDifference / (1000 * 60)) % 60;
      const hours = Math.floor(timeDifference / (1000 * 60 * 60)) % 24;
      const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
      $("#days").text(String(days).padStart(2, "0"));
      $("#hours").text(String(hours).padStart(2, "0"));
      $("#minutes").text(String(minutes).padStart(2, "0"));
      $("#seconds").text(String(seconds).padStart(2, "0"));
      if (timeDifference < 0) {
        clearInterval(countdownInterval);
        $(".countdown-value").text("00");
      }
    }
    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);
  }
  /*============================================================
    16. Tabs
  ==============================================================*/
  function tabs() {
    $(".cs_tab_links a").on("click", function (e) {
      var currentAttrValue = $(this).attr("href");
      //Tab and slider both activation code
      $(".cs_tabs " + currentAttrValue)
        .addClass("active")
        .siblings()
        .removeClass("active");
      $(this).parents("li").addClass("active").siblings().removeClass("active");
      e.preventDefault();
    });
  }
  /*============================================================
    17. Price Range Slider
  ==============================================================*/
  function priceRangeInit() {
    $("#priceRangeSlider").ionRangeSlider({
      type: "double",
      min: 0,
      max: 100,
      from: $("#priceRangeSlider").data("min-price"),
      to: $("#priceRangeSlider").data("max-price"),
      prefix: "$",
      grid: false,
      onStart: updateDisplay,
      onChange: updateDisplay,
    });
    function updateDisplay(data) {
      $("#selectedPrice").text("$" + data.from_pretty + " - " + data.to_pretty);
    }
  }
  /*=============================================================
    18. List And Grid View
   ==============================================================*/
  function listAndGridView() {
    $(".cs_grid_view").on("click", function () {
      $(this).addClass("active").siblings().removeClass("active");
      $(".cs_products_grid").addClass("active");
      $(".cs_product_item").addClass("cs_type_1");
    });

    $(".cs_list_view").on("click", function () {
      $(this).addClass("active").siblings().removeClass("active");
      $(".cs_products_grid").removeClass("active");
      $(".cs_product_item").removeClass("cs_type_1");
    });
  }
  /*=============================================================
    19. Dynamic contact form
  ===============================================================*/
  if ($.exists("#cs_form")) {
    const form = document.getElementById("cs_form");
    const result = document.getElementById("cs_result");

    form.addEventListener("submit", function (e) {
      const formData = new FormData(form);
      e.preventDefault();
      var object = {};
      formData.forEach((value, key) => {
        object[key] = value;
      });
      var json = JSON.stringify(object);
      result.innerHTML = "Please wait...";

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: json,
      })
        .then(async (response) => {
          let json = await response.json();
          if (response.status == 200) {
            result.innerHTML = json.message;
          } else {
            console.log(response);
            result.innerHTML = json.message;
          }
        })
        .catch((error) => {
          console.log(error);
          result.innerHTML = "Something went wrong!";
        })
        .then(function () {
          form.reset();
          setTimeout(() => {
            result.style.display = "none";
          }, 5000);
        });
    });
  }
  /*======================================================================
    20. Smooth Page Scroll
  ========================================================================*/
  function smoothScroll() {
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }
  /*-----------------------------------------------
    21. AOS Animation
  -------------------------------------------------*/
  function aosInit() {
    AOS.init({
      offset: 120,
      duration: 800,
      easing: "ease-in-out",
      once: false,
      mirror: false,
    });
  }

  /*=============================================================
    22. Contact Rotation
  ===============================================================*/
  function contactRotationInit() {
    const sliders = [
      ".cs_top_contact_slider",
      ".cs_top_social_slider",
      ".cs_main_contact_slider",
      ".cs_footer_contact_slider"
    ];

    if ($(sliders.join(",")).length > 0) {
      let currentIndex = 0;

      setInterval(() => {
        sliders.forEach(sliderSelector => {
          const $slider = $(sliderSelector);
          if ($slider.length > 0) {
            $slider.each(function () {
              const $children = $(this).children();
              $children.eq(currentIndex).removeClass("active");
              const nextIndex = (currentIndex + 1) % $children.length;
              $children.eq(nextIndex).addClass("active");
            });
          }
        });

        // Update global index based on a reference slider or just increment
        // Assuming all sliders have 2 children for now based on implementation
        currentIndex = (currentIndex + 1) % 2;
      }, 3000);
    }
  }
})(jQuery); // End of use strict
