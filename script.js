const poems = [
    /* TEMPLATE FOR POEMS {
        title: "THE NOW",
        date: "2025-06-13",
        content: `
I fear the future
Not because I don’t trust myself to harness my dreams
Not because I avoid all avenues of intimate connection
Not because I, as an absurdist, value the meaningless of life itself
But because there is no future
There is only the now
I breathe in the now 
I see the now
I feel the now
And beyond the now, there is only IF
IF I obsess over my ambitions, will I live out my dreams?
IF I expose my heart from its burrow, will I feel a connection?
IF I, as an explorer, will ever find meaning in life itself
Am I destined to see tomorrow?
Am I deserving to take this next breath?
Will I become hyper aware of every passing second
Wondering what could have been if I angled myself differently?
No
I angled this pen upon paper that came from the maker of my breath
The breath that carries me into tomorrow
The tomorrow that is my “future”
Do you see it?
There is only the now
The now is the future on a road travelled by the past
I feel peace, comfort, joy and excitement in the now
Why not savour
Why not forbid the existence of what if and have faith in what is
I fear the future
For it is a succubus that leeches on the now.
`
    }, */
    {
        title: "THE NOW",
        date: "2025-06-13",
        content: `
I fear the future
Not because I don’t trust myself to harness my dreams
Not because I avoid all avenues of intimate connection
Not because I, as an absurdist, value the meaningless of life itself
But because there is no future
There is only the now
I breathe in the now 
I see the now
I feel the now
And beyond the now, there is only IF
IF I obsess over my ambitions, will I live out my dreams?
IF I expose my heart from its burrow, will I feel a connection?
IF I, as an explorer, will ever find meaning in life itself
Am I destined to see tomorrow?
Am I deserving to take this next breath?
Will I become hyper aware of every passing second
Wondering what could have been if I angled myself differently?
No
I angled this pen upon paper that came from the maker of my breath
The breath that carries me into tomorrow
The tomorrow that is my “future”
Do you see it?
There is only the now
The now is the future on a road travelled by the past
I feel peace, comfort, joy and excitement in the now
Why not savour
Why not forbid the existence of what if and have faith in what is
I fear the future
For it is a succubus that leeches on the now.
`
    }
];

const poemContainer = document.getElementById('poem-container');
const searchInput = document.getElementById('search-input');
const dateFilter = document.getElementById('date-filter');
const menuIcon = document.getElementById('menu-icon');
const yearFilterMenu = document.getElementById('year-filter-menu');
const yearList = document.getElementById('year-list');
const clearFiltersButton = document.getElementById('clear-filters');

const menuIconToggle = document.querySelector('#menu-icon i'); // Get the icon element

const scrollToTopButton = document.getElementById('scroll-to-top');
const loadingIndicator = document.getElementById('loading-indicator');

let poemsLoaded = 0;
const poemsPerLoad = 10; // Number of poems to load at once
let currentFilteredPoems = [];

function typeWriterEffect(element, text, delay = 50) {
    let i = 0;
    element.innerHTML = ''; // Clear existing text
    function typing() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(typing, delay);
        }
    }
    typing();
}

function displayPoems(filteredPoems = poems, reset = false) {
    if (reset) {
        poemContainer.innerHTML = '';
        poemsLoaded = 0;
        loadingIndicator.style.display = 'none'; // Hide loading indicator on reset
    }

    currentFilteredPoems = filteredPoems; // Store the currently filtered poems

    const poemsToDisplay = currentFilteredPoems.slice(poemsLoaded, poemsLoaded + poemsPerLoad);

    if (poemsLoaded === 0 && poemsToDisplay.length === 0) {
        poemContainer.innerHTML = '<p class="empty-state-message">It seems no poems match your criteria. Try adjusting your filters or search terms.</p>';
        loadingIndicator.style.display = 'none'; // Hide loading indicator if no poems found
        return;
    }

    if (poemsToDisplay.length > 0) {
        loadingIndicator.style.display = 'block'; // Show loading indicator before displaying poems
    }

    let delay = 0; // Initialize delay for staggered animation
    poemsToDisplay.forEach((poem, index) => {
        const poemDiv = document.createElement('div');
        poemDiv.classList.add('poem');
        poemDiv.style.opacity = 0;
        poemDiv.style.transform = 'translateY(20px) scale(0.98)'; /* Added subtle scale */

        const title = document.createElement('h2');
        title.textContent = poem.title;

        const dateSpan = document.createElement('span');
        dateSpan.classList.add('poem-date');
        dateSpan.textContent = ` (${poem.date})`; // Display date next to title

        title.appendChild(dateSpan);

        const contentDiv = document.createElement('div');
        contentDiv.classList.add('poem-content');

        poemDiv.appendChild(title);
        poemDiv.appendChild(contentDiv);
        poemContainer.appendChild(poemDiv);

        setTimeout(() => {
            poemDiv.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            poemDiv.style.opacity = 1;
            poemDiv.style.transform = 'translateY(0) scale(1)'; /* Scale back to normal */

            const lines = poem.content.split('\n');
            let lineDelay = 0; // Delay for each line
            lines.forEach((line) => {
                const p = document.createElement('p');
                contentDiv.appendChild(p);
                setTimeout(() => {
                    typeWriterEffect(p, line);
                }, lineDelay); 
                lineDelay += 100; // Staggered line by line typing
            });

            // Adjust delay for the next poem to wait for the current poem's lines to finish typing
            delay += lineDelay; 

        }, delay); // Stagger poem entry
    });

    // After all poems in the batch are processed, hide the loading indicator
    setTimeout(() => {
        loadingIndicator.style.display = 'none';
    }, delay + 500); // Add a small buffer after the last poem's animation

    poemsLoaded += poemsToDisplay.length;

    if (poemsLoaded >= currentFilteredPoems.length && currentFilteredPoems.length > 0) {
        const endMessage = document.createElement('p');
        endMessage.style.textAlign = 'center';
        endMessage.style.color = '#888';
        endMessage.style.marginTop = '20px';
        endMessage.textContent = 'End of poems.';
        poemContainer.appendChild(endMessage);
        loadingIndicator.style.display = 'none'; // Ensure loading indicator is hidden at the end
    }
}

function loadMorePoems() {
    if (poemsLoaded < currentFilteredPoems.length) {
        loadingIndicator.style.display = 'block'; // Show loading indicator before loading more
        setTimeout(() => {
            displayPoems(currentFilteredPoems);
        }, 500); // Simulate network delay
    }
}

function filterPoems() {
    const searchTerm = searchInput.value.toLowerCase();
    const filterDate = dateFilter.value;
    const selectedYear = yearFilterMenu.dataset.selectedYear; // Get the selected year from a data attribute

    let filtered = poems.filter(poem => {
        const matchesTitle = poem.title.toLowerCase().includes(searchTerm);
        const matchesDate = filterDate ? poem.date === filterDate : true;
        
        const poemYear = new Date(poem.date).getFullYear().toString();
        const matchesYear = selectedYear ? (selectedYear === 'all' || poemYear === selectedYear) : true;

        return matchesTitle && matchesDate && matchesYear;
    });

    displayPoems(filtered, true);
}

yearList.addEventListener('click', (event) => {
    const year = event.target.dataset.year;
    if (year) {
        yearFilterMenu.dataset.selectedYear = year; // Store the selected year
        filterPoems();
        yearFilterMenu.classList.remove('open'); // Close menu after selection
    }
});

searchInput.addEventListener('input', filterPoems);
dateFilter.addEventListener('change', filterPoems);
clearFiltersButton.addEventListener('click', () => {
    searchInput.value = '';
    dateFilter.value = '';
    yearFilterMenu.dataset.selectedYear = ''; // Clear selected year
    displayPoems(poems, true);
});

function getUniqueYears() {
    const years = new Set();
    poems.forEach(poem => {
        const year = new Date(poem.date).getFullYear();
        years.add(year);
    });
    return Array.from(years).sort((a, b) => b - a);
}

function getPoemCountByYear() {
    const yearCounts = {};
    poems.forEach(poem => {
        const year = new Date(poem.date).getFullYear();
        yearCounts[year] = (yearCounts[year] || 0) + 1;
    });
    return yearCounts;
}

function populateYearFilter() {
    const years = getUniqueYears();
    const yearCounts = getPoemCountByYear();
    yearList.innerHTML = '';

    // Add an "All Poems" option
    const allPoemsItem = document.createElement('li');
    allPoemsItem.textContent = `All Poems (${poems.length})`;
    allPoemsItem.dataset.year = 'all';
    yearList.appendChild(allPoemsItem);

    years.forEach(year => {
        const listItem = document.createElement('li');
        listItem.textContent = `${year} (${yearCounts[year] || 0} Poems)`;
        listItem.dataset.year = year;
        yearList.appendChild(listItem);
    });
}

// Intersection Observer for lazy loading
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && poemsLoaded < currentFilteredPoems.length) {
            loadMorePoems();
        }
    });
}, { threshold: 0.5 }); // Trigger when 50% of the target is visible

document.addEventListener('DOMContentLoaded', () => {
    displayPoems(poems, true); // Initial load, reset to true
    document.getElementById('current-year').textContent = new Date().getFullYear();

    menuIcon.addEventListener('click', () => {
        yearFilterMenu.classList.toggle('open');
        menuIconToggle.classList.toggle('fa-bars');
        menuIconToggle.classList.toggle('fa-times');
    });

    populateYearFilter(); // Call to populate the year filter

    // Observe the footer for infinite scrolling
    observer.observe(document.querySelector('footer'));

    // Scroll-to-top button logic
    window.addEventListener('scroll', () => {
        if (window.scrollY > 200) { // Show button after scrolling 200px
            scrollToTopButton.style.display = 'block';
        } else {
            scrollToTopButton.style.display = 'none';
        }
    });

    scrollToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

// Smooth scrolling (optional, if more navigation is added)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
