$(document).ready(function () {
    // Ajoute un défilement fluide pour tous les liens avec des ancres
    $("a[href^='#']").on('click', function (event) {
        event.preventDefault();

        var target = this.hash;
        $('html, body').animate({
            scrollTop: $(target).offset().top
        }, 800, function () {
            window.location.hash = target;
        });
    });
});

$(function(){
    $(".navbar a, footer a").on("click", function(event){
        event.preventDefault();
        var hash = this.hash;

        $('body').animate(
            {
                scrollTop: $(hash).offset().top
            }
        )

    });
})