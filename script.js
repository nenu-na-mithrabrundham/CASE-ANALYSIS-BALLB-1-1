
const searchInput = document.getElementById("searchInput");

const pdfCards = document.querySelectorAll(".pdf-card");

const filterButtons = document.querySelectorAll(".filter-btn");

const noResults = document.getElementById("noResults");

const totalPapers = document.getElementById("totalPapers");

let activeFilter = "all";

function filterPapers() {

    const searchValue = searchInput.value.toLowerCase().trim();

    let visibleCount = 0;

    pdfCards.forEach(card => {

        const paperName = card.innerText.toLowerCase();

        const category = card.dataset.category;

        const matchesSearch = paperName.includes(searchValue);

        const matchesFilter =
            activeFilter === "all" || category === activeFilter;

        if (matchesSearch && matchesFilter) {

            card.style.display = "flex";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    totalPapers.textContent = visibleCount;

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";

}


// Search functionality

searchInput.addEventListener("input", filterPapers);


// Filter functionality

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        filterPapers();

    });

});


// Initial display

filterPapers();
