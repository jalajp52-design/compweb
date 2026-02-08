$(document).ready(function() {
    $('#registerForm').submit(function(e) {
        e.preventDefault();
        var name = $('#name').val();
        var email = $('#email').val();
        var password = $('#password').val();
        if (name && email && password) {
            localStorage.setItem('user', JSON.stringify({name: name, email: email, password: password}));
            alert('Registered successfully!');
            window.location.href = 'login.html';
        } else {
            $('#error').text('All fields required');
        }
    });
});
