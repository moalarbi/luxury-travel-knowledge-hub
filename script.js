document.addEventListener('DOMContentLoaded', () => {
    const sourceCardsContainer = document.getElementById('source-cards-container');
    const searchInput = document.getElementById('search-input');
    const categoryFiltersContainer = document.getElementById('category-filters');
    const totalResourcesElem = document.getElementById('total-resources');
    const essentialResourcesElem = document.getElementById('essential-resources');
    const favoriteResourcesElem = document.getElementById('favorite-resources');
    const totalCategoriesElem = document.getElementById('total-categories');
    const generalNotesTextarea = document.getElementById('general-notes');
    const saveNotesButton = document.getElementById('save-notes-button');
    const keywordsListContainer = document.getElementById('keywords-list');

    let currentSources = sources; // 'sources' is loaded from data.js
    let activeCategory = 'All';

    // Load general notes from LocalStorage
    const savedGeneralNotes = localStorage.getItem('generalNotes');
    if (savedGeneralNotes) {
        generalNotesTextarea.value = savedGeneralNotes;
    }

    // Save general notes to LocalStorage
    saveNotesButton.addEventListener('click', () => {
        localStorage.setItem('generalNotes', generalNotesTextarea.value);
        alert('تم حفظ الملاحظات العامة بنجاح!');
    });

    // Function to render source cards
    const renderSourceCards = (filteredSources) => {
        sourceCardsContainer.innerHTML = '';
        if (filteredSources.length === 0) {
            sourceCardsContainer.innerHTML = '<p style="text-align: center; width: 100%;">لا توجد مصادر مطابقة لمعايير البحث أو التصفية.</p>';
            return;
        }

        filteredSources.forEach(source => {
            const isFavorite = localStorage.getItem(`favorite-${source.name}`) === 'true';
            const personalNotes = localStorage.getItem(`notes-${source.name}`) || '';

            const card = document.createElement('div');
            card.classList.add('source-card');
            card.innerHTML = `
                <h3>${source.name}</h3>
                <div class="meta-info">
                    <span><strong>النوع:</strong> ${source.type}</span>
                    <span><strong>الفئة:</strong> ${source.category}</span>
                    <span><strong>مستوى الأهمية:</strong> ${source.importance === 'Essential' ? 'أساسي' : source.importance === 'Advanced' ? 'متقدم' : 'إلهام'}</span>
                </div>
                <p class="summary"><strong>ملخص:</strong> ${source.arabicSummary}</p>
                <p><strong>لماذا يهم هذا المصدر:</strong> ${source.whyMatters}</p>
                <p><strong>ماذا ستتعلم منه:</strong> ${source.whatToLearn}</p>
                <div class="keywords">
                    ${source.keywords.map(keyword => `<span>${keyword}</span>`).join('')}
                </div>
                <div class="actions">
                    <div class="button-group">
                        <a href="${source.link}" target="_blank" rel="noopener noreferrer" class="open-source-button">فتح المصدر</a>
                        <button class="favorite-button ${isFavorite ? 'active' : ''}" data-source-name="${source.name}"> ${isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}</button>
                    </div>
                </div>
                <div class="notes-area">
                    <h4>ملاحظاتي الشخصية</h4>
                    <textarea class="personal-notes-textarea" data-source-name="${source.name}" placeholder="اكتب ملاحظاتك الشخصية حول هذا المصدر...">${personalNotes}</textarea>
                    <button class="save-personal-notes-button" data-source-name="${source.name}">حفظ الملاحظات</button>
                </div>
            `;
            sourceCardsContainer.appendChild(card);
        });

        // Add event listeners for favorite buttons
        document.querySelectorAll('.favorite-button').forEach(button => {
            button.addEventListener('click', (event) => {
                const sourceName = event.target.dataset.sourceName;
                let isFavorite = localStorage.getItem(`favorite-${sourceName}`) === 'true';
                if (isFavorite) {
                    localStorage.removeItem(`favorite-${sourceName}`);
                    event.target.classList.remove('active');
                    event.target.textContent = 'إضافة إلى المفضلة';
                } else {
                    localStorage.setItem(`favorite-${sourceName}`, 'true');
                    event.target.classList.add('active');
                    event.target.textContent = 'إزالة من المفضلة';
                }
                updateDashboard();
            });
        });

        // Add event listeners for personal notes save buttons
        document.querySelectorAll('.save-personal-notes-button').forEach(button => {
            button.addEventListener('click', (event) => {
                const sourceName = event.target.dataset.sourceName;
                const textarea = document.querySelector(`.personal-notes-textarea[data-source-name="${sourceName}"]`);
                localStorage.setItem(`notes-${sourceName}`, textarea.value);
                alert('تم حفظ ملاحظاتك الشخصية بنجاح!');
            });
        });
    };

    // Function to update dashboard statistics
    const updateDashboard = () => {
        totalResourcesElem.textContent = sources.length;
        essentialResourcesElem.textContent = sources.filter(s => s.importance === 'Essential').length;
        favoriteResourcesElem.textContent = sources.filter(s => localStorage.getItem(`favorite-${s.name}`) === 'true').length;

        const categories = [...new Set(sources.map(s => s.category))];
        totalCategoriesElem.textContent = categories.length;
    };

    // Function to render category filters
    const renderCategoryFilters = () => {
        const categories = ['All', ...new Set(sources.map(s => s.category))];
        categoryFiltersContainer.innerHTML = '';

        categories.forEach(category => {
            const button = document.createElement('button');
            button.classList.add('category-filter-button');
            if (category === activeCategory) {
                button.classList.add('active');
            }
            button.textContent = category === 'All' ? 'الكل' : category;
            button.dataset.category = category;
            button.addEventListener('click', (event) => {
                activeCategory = event.target.dataset.category;
                filterAndRenderSources();
                document.querySelectorAll('.category-filter-button').forEach(btn => btn.classList.remove('active'));
                event.target.classList.add('active');
            });
            categoryFiltersContainer.appendChild(button);
        });
    };

    // Function to render keywords library
    const renderKeywordsLibrary = () => {
        const allKeywords = [...new Set(sources.flatMap(s => s.keywords))];
        keywordsListContainer.innerHTML = '';

        allKeywords.forEach(keyword => {
            const keywordItem = document.createElement('div');
            keywordItem.classList.add('keyword-item');
            keywordItem.innerHTML = `<span>${keyword}</span><button class="copy-keyword-button" data-keyword="${keyword}">نسخ</button>`;
            keywordsListContainer.appendChild(keywordItem);
        });

        document.querySelectorAll('.copy-keyword-button').forEach(button => {
            button.addEventListener('click', (event) => {
                const keywordToCopy = event.target.dataset.keyword;
                navigator.clipboard.writeText(keywordToCopy).then(() => {
                    alert(`تم نسخ الكلمة المفتاحية: ${keywordToCopy}`);
                }).catch(err => {
                    console.error('Failed to copy: ', err);
                });
            });
        });
    };

    // Function to filter and render sources based on search and category
    const filterAndRenderSources = () => {
        let filtered = sources;

        // Apply category filter
        if (activeCategory !== 'All') {
            filtered = filtered.filter(source => source.category === activeCategory);
        }

        // Apply search filter
        const searchTerm = searchInput.value.toLowerCase();
        if (searchTerm) {
            filtered = filtered.filter(source =>
                source.name.toLowerCase().includes(searchTerm) ||
                source.arabicSummary.toLowerCase().includes(searchTerm) ||
                source.whyMatters.toLowerCase().includes(searchTerm) ||
                source.whatToLearn.toLowerCase().includes(searchTerm) ||
                source.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm))
            );
        }

        renderSourceCards(filtered);
    };

    // Event listener for search input
    searchInput.addEventListener('input', filterAndRenderSources);

    // Initial render
    updateDashboard();
    renderCategoryFilters();
    renderKeywordsLibrary();
    filterAndRenderSources(); // Render all sources initially
});
