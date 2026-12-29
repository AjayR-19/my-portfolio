
$(document).ready(function () {

    // Automatically update copyright year
    $(".year").text(new Date().getFullYear());

    // Mobile navigation toggle
    $(".menu-toggle").click(function () {
        $(".navbar").toggleClass("open");
    });

    // Close navigation after selecting a page
    $(".navbar a").click(function () {
        $(".navbar").removeClass("open");
    });

});
