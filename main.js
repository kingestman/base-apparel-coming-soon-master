const userEmail = document.getElementById('email');
const errortext = document.getElementById('errortext');
const error = document.getElementById('error');

function validateEmail(email) {
    const emailPattern =
        /^(?!.*\.\.)[a-zA-Z0-9][a-zA-Z0-9._%+-]{0,63}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/gm;
    return emailPattern.test(email);
}

submitButton.addEventListener('click', function (event) {
    event.preventDefault();

    if (!validateEmail(userEmail.value)) {
        errortext.style.display = 'block';
        error.style.display = 'inline';
        userEmail.style.border = '2px solid #F96464';
        return;
    } else {
        alert('Thanks for submitting');
    }
});
