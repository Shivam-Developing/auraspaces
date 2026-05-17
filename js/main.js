(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.nav-bar').addClass('sticky-top');
        } else {
            $('.nav-bar').removeClass('sticky-top');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Header carousel
    $(".header-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1500,
        items: 1,
        dots: true,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ]
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        margin: 24,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            992:{
                items:2
            }
        }
    });

    // Premium Client-Side Property Filter System
    $(document).ready(function() {
        $('#btn-search-filter').on('click', function(e) {
            e.preventDefault();

            // Get filter values
            var selectedType = $('#filter-type').val();
            var selectedLocation = $('#filter-location').val();
            var selectedBhk = $('#filter-bhk').val();
            var selectedBudget = $('#filter-budget').val();

            // Select all property items
            var $properties = $('.property-item-container');
            var matchedCount = 0;

            $properties.each(function() {
                var $el = $(this);
                
                // Read data attributes
                var type = $el.data('type') || '';
                var city = $el.data('city') || '';
                var bhk = $el.data('bhk') || '';
                var budget = $el.data('budget') || '';

                // Filtering conditions
                var matchType = (selectedType === 'all' || type === selectedType);
                var matchLocation = (selectedLocation === 'all' || city === selectedLocation);
                var matchBhk = (selectedBhk === 'all' || bhk === selectedBhk);
                var matchBudget = (selectedBudget === 'all' || budget === selectedBudget);

                if (matchType && matchLocation && matchBhk && matchBudget) {
                    $el.removeClass('filtered-out');
                    matchedCount++;
                } else {
                    $el.addClass('filtered-out');
                }
            });

            // Smooth scroll down to property section if on mobile/tablet or not in view
            var targetOffset = $('#property-list-section').offset();
            if (targetOffset) {
                $('html, body').animate({
                    scrollTop: targetOffset.top - 100
                }, 800);
            }

            // Optional: Provide UI feedback if no matching properties are found
            var $noResults = $('#no-filter-results');
            if (matchedCount === 0) {
                if ($noResults.length === 0) {
                    $('.tab-content').append(
                        '<div id="no-filter-results" class="text-center py-5 wow fadeIn" data-wow-delay="0.1s">' +
                        '  <i class="fa fa-search-minus text-secondary mb-3" style="font-size: 3rem;"></i>' +
                        '  <h4 class="fw-bold">No Matching Properties Found</h4>' +
                        '  <p class="text-muted">Try broadening your filters or looking for similar parameters.</p>' +
                        '</div>'
                    );
                } else {
                    $noResults.show();
                }
                $('.tab-content > .tab-pane').hide();
            } else {
                if ($noResults.length > 0) {
                    $noResults.hide();
                }
                // Show active tab
                $('.tab-content > .tab-pane.active').show();
            }
        });
    });
    
})(jQuery);
