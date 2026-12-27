
// Select filter buttons and menu items
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

// Add click event to each filter button
filterButtons.forEach((button) => {

    button.addEventListener("click", function () {

        const selectedCategory = button.dataset.category;

        // Update active button
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter menu items
        menuItems.forEach((item) => {

            const itemCategory = item.dataset.category;

            if (selectedCategory === "all" || selectedCategory === itemCategory) {
                item.style.display = "";
            } else {
                item.style.display = "none";
            }

        });

    });

});

