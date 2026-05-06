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

const priorityOrder = {
	open: 0,
	pending: 1,
	closed: 2,
};

const statusClassMap = {
	open: 'is-open',
	pending: 'is-pending',
	closed: 'is-closed',
};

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

function normalize(text) {
	return text.toLowerCase().trim();
}

function getFilters() {
	return {
		query: normalize(elements.searchInput.value),
		category: elements.categorySelect.value,
		status: elements.statusSelect.value,
		sortBy: elements.sortSelect.value,
	};
}

function matchesSearch(item, query) {
	if (!query) {
		return true;
	}

	return [item.reference, item.customer, item.status].some((value) => normalize(value).includes(query));
}

function matchesFilters(item, filters) {
	const matchesCategory = filters.category === 'all' || item.category === filters.category;
	const matchesStatus = filters.status === 'all' || normalize(item.status) === filters.status;

	return matchesSearch(item, filters.query) && matchesCategory && matchesStatus;
}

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

function getStatusClass(status) {
	return statusClassMap[normalize(status)] || '';
}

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

function renderList() {
	const filters = getFilters();
	const visibleItems = sortItems(data.filter((item) => matchesFilters(item, filters)), filters.sortBy);

	elements.list.innerHTML = visibleItems.length
		? visibleItems.map(renderItem).join('')
		: '<div class="list-item"><div class="customer">No records found.</div></div>';
}

function openSidebar() {
	elements.sidebar.classList.add('is-open');
	elements.backdrop.hidden = false;
}

function closeSidebar() {
	elements.sidebar.classList.remove('is-open');
	elements.backdrop.hidden = true;
}

elements.searchInput.addEventListener('input', renderList);
elements.categorySelect.addEventListener('change', renderList);
elements.statusSelect.addEventListener('change', renderList);
elements.sortSelect.addEventListener('change', renderList);
elements.mobileMenuButton.addEventListener('click', openSidebar);
elements.closeSidebarButton.addEventListener('click', closeSidebar);
elements.backdrop.addEventListener('click', closeSidebar);

renderList();
