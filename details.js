function loadDetails() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');

    if(productId) {
        fetch('https://fakestoreapi.com/products/' + productId)
            .then(res => res.json())
            .then(product => {
                const content = document.getElementById('content');
                content.innerHTML = `
                    <div class="img-box">
                        <img src="${product.image}" alt="${product.title}">
                    </div>
                    <div class="info-box">
                        <h2>${product.title}</h2>
                        <div class="price">$${product.price}</div>
                        <p class="desc">${product.description}</p>
                        <p><strong>Category:</strong> ${product.category}</p>
                        <a href="store.html" class="back-btn">Back to Store</a>
                    </div>
                `;
            })
            .catch(err => {
                document.getElementById('content').innerText = "Error loading product.";
            });
    } else {
        document.getElementById('content').innerText = "No product selected.";
    }
}