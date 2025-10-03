// Global shopping list variable
let shoppingList = [
    { name: "Milk", quantity: 2, isPurchased: false, price: 35.50, sum: 71.00 },
    { name: "Bread", quantity: 1, isPurchased: false, price: 25.00, sum: 25.00 },
    { name: "Eggs", quantity: 10, isPurchased: true, price: 4.50, sum: 45.00 },
    { name: "Cheese", quantity: 0.5, isPurchased: false, price: 300.00, sum: 150.00 },
    { name: "Coffee", quantity: 1, isPurchased: true, price: 180.00, sum: 180.00 }
];

// Helper to set output messages (used for general actions, not reports)
function setOutputMessage(message, isError = false) {
    const output = document.getElementById('message-output');
    output.innerText = message;
    output.style.color = isError ? 'red' : 'green';
    console.log(message);
}

// 1. Calculate Total Sum of All Products

/**
 * Calculates the total cost of all products in the list.
 * @returns {number} Total cost.
 */
function calculateTotalSum() {
    // Use reduce to sum up the 'sum' property of all items
    const total = shoppingList.reduce((acc, item) => acc + item.sum, 0);
    return total;
}

// 2. Calculate Sum of Purchased and Remaining Products

/**
 * Calculates the total cost of items based on their purchase status.
 * @param {boolean} isPurchasedStatus - true for purchased, false for remaining.
 * @returns {number} Total cost for the specified status.
 */
function calculateSumByStatus(isPurchasedStatus) {
    const sum = shoppingList
        .filter(item => item.isPurchased === isPurchasedStatus)
        .reduce((acc, item) => acc + item.sum, 0);
    return sum;
}

// Function to update the financial reports section
function updateFinancialReports() {
    const totalAll = calculateTotalSum();
    const totalPurchased = calculateSumByStatus(true);
    const totalRemaining = calculateSumByStatus(false);
    
    document.getElementById('total-cost-all').innerText = `${totalAll.toFixed(2)} UAH`;
    document.getElementById('total-cost-purchased').innerText = `${totalPurchased.toFixed(2)} UAH`;
    document.getElementById('total-cost-remaining').innerText = `${totalRemaining.toFixed(2)} UAH`;
    
    console.log(`Report: Total=${totalAll.toFixed(2)}, Purchased=${totalPurchased.toFixed(2)}, Remaining=${totalRemaining.toFixed(2)}`);
}

// 3. Display Products Sorted by Sum

/**
 * Sorts and displays the list based on the item's 'sum' property.
 * @param {string} order - 'ASC' (low to high) or 'DESC' (high to low).
 */
function displaySortedList(order) {
    const listContainer = document.getElementById('shopping-list-output');
    if (!listContainer) return;

    // First, apply the required sorting (non-purchased first)
    let displayList = [...shoppingList].sort((a, b) => a.isPurchased - b.isPurchased);

    // Secondary sorting by sum
    displayList.sort((a, b) => {
        if (order === 'DESC') {
            return b.sum - a.sum; // High to low
        } else {
            return a.sum - b.sum; // Low to high
        }
    });

    let html = '';
    let totalCost = calculateTotalSum();

    displayList.forEach(item => {
        const statusText = item.isPurchased ? 'Purchased ✅' : 'Not Purchased ❌';
        const className = item.isPurchased ? 'purchased' : 'not-purchased';

        html += `
            <div class="product-item ${className}">
                <div class="product-details">
                    <span class="product-name">${item.name}</span>
                    <p>${item.quantity} pcs. x ${item.price.toFixed(2)} UAH</p>
                </div>
                <div class="status">
                    <div>${statusText}</div>
                    <strong>${item.sum.toFixed(2)} UAH</strong>
                </div>
            </div>
        `;
    });
    
    // Add Total Summary
    html += `<div class="product-item" style="font-size: 1.2em; border-top: 2px solid #333;">
                <strong>TOTAL:</strong>
                <strong>${totalCost.toFixed(2)} UAH</strong>
            </div>`;

    listContainer.innerHTML = html;
    
    const sortMessage = order === 'ASC' ? "List sorted by Sum: Low to High." : "List sorted by Sum: High to Low.";
    setOutputMessage(sortMessage, false);
}

// Function for the initial load
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initial display (default sorting: non-purchased first)
    displaySortedList('NONE'); // Use 'NONE' to rely only on the isPurchased sort

    // 2. Update financial reports
    updateFinancialReports();
});