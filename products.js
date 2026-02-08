$(document).ready(function() {
    if (localStorage.getItem('loggedIn') !== 'true') {
        window.location.href = 'login.html';
    }
    if (localStorage.getItem('loggedIn') === 'true') {
        $('#navButtons').html('<a href="index.html" class="btn btn-outline-light me-2">Home</a><a href="order-details.html" class="btn btn-outline-light me-2">My Orders</a><a href="#" class="btn btn-outline-light me-2" onclick="logout()">Logout</a>');
    } else {
        $('#navButtons').html('<a href="index.html" class="btn btn-outline-light me-2">Home</a><a href="order-details.html" class="btn btn-outline-light me-2">My Orders</a><a href="login.html" class="btn btn-outline-light me-2">Login</a><a href="register.html" class="btn btn-warning">Register</a>');
    }
    $.getJSON('data.json', function(data) {
        displayProducts(data);
        $('#search').on('input', function() {
            var query = $(this).val().toLowerCase();
            var filtered = data.filter(p => p.name.toLowerCase().includes(query));
            displayProducts(filtered);
        });
    });
});

function logout() {
    localStorage.removeItem('loggedIn');
    window.location.href = 'index.html';
}

function displayProducts(products) {
    $('#productList').empty();
    products.forEach(p => {
        $('#productList').append(`
            <div class="col-md-4 product">
                <img src="${p.image}" alt="${p.name}" class="img-fluid">
                <h5>${p.name}</h5>
                <p>${p.description}</p>
                <p><strong>${p.price} rupees</strong></p>
                <a href="order.html?id=${p.id}" class="btn btn-primary">Order</a>
            </div>
        `);
    });
}
