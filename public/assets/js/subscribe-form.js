
/* ==================================================
    Contact Form Validations
================================================== */

$(document).ready(function() {
    $(".subscribe-form").submit(function(e) {
        e.preventDefault(); // Prevent the default form submission

        var $form = $(this);
        var formData = $(this).serialize();

        $("#alert-message-subscribe").slideUp(750, function () {
            $('#alert-message-subscribe').hide();
            $('#submit2').attr('disabled', 'disabled');

            $.ajax({
                type: "POST",
                url: "/api/subscribe",
                data: formData
            })
            .done(function(data, _textStatus, jqXHR) {
                $('#alert-message-subscribe').html(data); // Set the response message
                // Clear input only on success
                if (jqXHR && jqXHR.status === 200) {
                    if ($form && $form.length && $form[0] && typeof $form[0].reset === "function") {
                        $form[0].reset();
                    } else {
                        $form.find('input[type="email"], input[name="email"]').val('');
                    }
                }
            })
            .fail(function(xhr) {
                $('#alert-message-subscribe').html(xhr && xhr.responseText ? xhr.responseText : "There was a problem with your submission, please try again.");
            })
            .always(function() {
                $('#alert-message-subscribe').slideDown('slow');
                $('#submit2').removeAttr('disabled');
            });
        });
    });
});
