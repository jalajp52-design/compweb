$(document).ready(function() {
    $('#loginForm').submit(function(e) {
        e.preventDefault();
        var email = $('#email').val();
        var password = $('#password').val();
        var user = JSON.parse(localStorage.getItem('user'));
        if (user && user.email === email && user.password === password) {
            localStorage.setItem('loggedIn', 'true');
            alert('Login successful!');
            window.location.href = 'products.html';
        } else {
            $('#error').text('Invalid credentials');
        }
    });
});
