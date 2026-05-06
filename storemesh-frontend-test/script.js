// Mock data used to render the list
const data = [
	{ reference: 'SM-1042', customer: 'Northwind Co.', status: 'Open', updated: 'Today', category: 'orders' },
	{ reference: 'SM-1038', customer: 'Blue Harbor', status: 'Pending', updated: 'Yesterday', category: 'shipping' },
	{ reference: 'SM-1032', customer: 'Atlas Parts', status: 'Closed', updated: '2 days ago', category: 'warehouse' },
	{ reference: 'SM-1027', customer: 'Evergreen', status: 'Open', updated: '2 days ago', category: 'orders' },
	{ reference: 'SM-1019', customer: 'Metro Supply', status: 'Pending', updated: '3 days ago', category: 'shipping' },
	{ reference: 'SM-1011', customer: 'Union Market', status: 'Closed', updated: 'Last week', category: 'warehouse' },
	{ reference: 'SM-1004', customer: 'Prime Foods', status: 'Open', updated: 'Last week', category: 'orders' },
	{ reference: 'SM-0998', customer: 'Summit Retail', status: 'Pending', updated: 'Last week', category: 'shipping' },
];

// Sort order for the priority option
const priorityOrder = {
	open: 0,
	pending: 1,
	closed: 2,
};

// Map status values to CSS class names
const statusClassMap = {
	open: 'is-open',
	pending: 'is-pending',
	closed: 'is-closed',
};

// Cache DOM elements once for easier access
const elements = {
	list: document.getElementById('dataList'),
	searchInput: document.getElementById('searchInput'),
	categorySelect: document.getElementById('categorySelect'),
	statusSelect: document.getElementById('statusSelect'),
	sortSelect: document.getElementById('sortSelect'),
	sidebar: document.getElementById('sidebar'),
	backdrop: document.getElementById('backdrop'),
	mobileMenuButton: document.getElementById('mobileMenuButton'),
	closeSidebarButton: document.getElementById('closeSidebarButton'),
};

// Normalize text for safe comparisons
function normalize(text) {
	return text.toLowerCase().trim();
}

// Read the current filter values from the UI
function getFilters() {
	return {
		query: normalize(elements.searchInput.value),
		category: elements.categorySelect.value,
		status: elements.statusSelect.value,
		sortBy: elements.sortSelect.value,
	};
}

// Check whether a row matches the search text
function matchesSearch(item, query) {
	if (!query) {
		return true;
	}

	return [item.reference, item.customer, item.status].some((value) => normalize(value).includes(query));
}

// Check all filter conditions together
function matchesFilters(item, filters) {
	const matchesCategory = filters.category === 'all' || item.category === filters.category;
	const matchesStatus = filters.status === 'all' || normalize(item.status) === filters.status;

	return matchesSearch(item, filters.query) && matchesCategory && matchesStatus;
}

// Return a new sorted array without mutating the original data
function sortItems(items, sortBy) {
	return [...items].sort((left, right) => {
		if (sortBy === 'oldest') {
			return right.reference.localeCompare(left.reference);
		}

		if (sortBy === 'priority') {
			return priorityOrder[normalize(left.status)] - priorityOrder[normalize(right.status)];
		}

		return left.reference.localeCompare(right.reference);
	});
}

// Build the CSS class for the status badge
function getStatusClass(status) {
	return statusClassMap[normalize(status)] || '';
}

// Create one HTML row for the list
function renderItem(item) {
	return `
		<article class="list-item">
			<div class="reference">${item.reference}</div>
			<div class="customer">${item.customer}</div>
			<div class="status-pill ${getStatusClass(item.status)}">${item.status}</div>
			<div class="updated">${item.updated}</div>
		</article>
	`;
}

// Filter, sort, and render the list
function renderList() {
	const filters = getFilters();
	const visibleItems = sortItems(data.filter((item) => matchesFilters(item, filters)), filters.sortBy);

	elements.list.innerHTML = visibleItems.length
		? visibleItems.map(renderItem).join('')
		: '<div class="list-item"><div class="customer">No records found.</div></div>';
}

// Mobile sidebar open / close actions
function openSidebar() {
	elements.sidebar.classList.add('is-open');
	elements.backdrop.hidden = false;
}

function closeSidebar() {
	elements.sidebar.classList.remove('is-open');
	elements.backdrop.hidden = true;
}

// Wire up events
elements.searchInput.addEventListener('input', renderList);
elements.categorySelect.addEventListener('change', renderList);
elements.statusSelect.addEventListener('change', renderList);
elements.sortSelect.addEventListener('change', renderList);
elements.mobileMenuButton.addEventListener('click', openSidebar);
elements.closeSidebarButton.addEventListener('click', closeSidebar);
elements.backdrop.addEventListener('click', closeSidebar);

renderList();
