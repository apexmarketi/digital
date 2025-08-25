var sendEmail = document.querySelector('#sendemail');
sendEmail.addEventListener('click', () => {
    event.preventDefault();
    var popupEmail = document.getElementById('sendedemail');
    var closeBtn = document.getElementById('close-email');

    closeBtn.addEventListener('click', function() {
        popupEmail.style.display = 'none';
    });

    window.addEventListener('click', function(event) {
        if (event.target == popupEmail) {
            popupEmail.style.display = 'none';
        }
    });

    popupEmail.style.display = 'block';
});