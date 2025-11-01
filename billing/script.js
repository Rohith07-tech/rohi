// Database Manager using localStorage
class Database {
    constructor() {
        this.initializeDatabase();
    }

    initializeDatabase() {
        // Initialize menu items if not exists
        if (!localStorage.getItem('menuItems')) {
            const defaultMenu = [
                { id: 1, name: 'Pizza Margherita', price: 250, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop' },
                { id: 2, name: 'Burger Deluxe', price: 180, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop' },
                { id: 3, name: 'Pasta Carbonara', price: 220, image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=300&fit=crop' },
                { id: 4, name: 'Caesar Salad', price: 150, image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop' },
                { id: 5, name: 'Grilled Chicken', price: 300, image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop' },
                { id: 6, name: 'Chocolate Cake', price: 120, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop' }
            ];
            this.saveMenuItems(defaultMenu);
        }

        // Initialize cart if not exists
        if (!localStorage.getItem('cart')) {
            this.saveCart([]);
        }

        // Initialize orders if not exists
        if (!localStorage.getItem('orders')) {
            this.saveOrders([]);
        }
    }

    // Menu Items Operations
    getMenuItems() {
        const items = localStorage.getItem('menuItems');
        return items ? JSON.parse(items) : [];
    }

    saveMenuItems(items) {
        localStorage.setItem('menuItems', JSON.stringify(items));
    }

    addMenuItem(item) {
        const items = this.getMenuItems();
        const newId = items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
        const newItem = {
            id: newId,
            name: item.name,
            price: parseFloat(item.price),
            image: item.image || 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop'
        };
        items.push(newItem);
        this.saveMenuItems(items);
        return newItem;
    }

    updateMenuItem(id, itemData) {
        const items = this.getMenuItems();
        const index = items.findIndex(item => item.id === id);
        if (index !== -1) {
            items[index] = {
                ...items[index],
                name: itemData.name,
                price: parseFloat(itemData.price),
                image: itemData.image || items[index].image
            };
            this.saveMenuItems(items);
            return items[index];
        }
        return null;
    }

    deleteMenuItem(id) {
        const items = this.getMenuItems();
        const filtered = items.filter(item => item.id !== id);
        this.saveMenuItems(filtered);
        return filtered;
    }

    getMenuItemById(id) {
        const items = this.getMenuItems();
        return items.find(item => item.id === id);
    }

    // Cart Operations
    getCart() {
        const cart = localStorage.getItem('cart');
        return cart ? JSON.parse(cart) : [];
    }

    saveCart(cart) {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    addToCart(itemId, quantity = 1) {
        const cart = this.getCart();
        const item = this.getMenuItemById(itemId);
        
        if (!item) return null;

        const existingIndex = cart.findIndex(cartItem => cartItem.id === itemId);
        
        if (existingIndex !== -1) {
            cart[existingIndex].quantity += quantity;
        } else {
            cart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity: quantity
            });
        }
        
        this.saveCart(cart);
        return cart;
    }

    updateCartItemQuantity(itemId, quantity) {
        const cart = this.getCart();
        const index = cart.findIndex(item => item.id === itemId);
        
        if (index !== -1) {
            if (quantity <= 0) {
                cart.splice(index, 1);
            } else {
                cart[index].quantity = quantity;
            }
            this.saveCart(cart);
        }
        return cart;
    }

    removeFromCart(itemId) {
        const cart = this.getCart();
        const filtered = cart.filter(item => item.id !== itemId);
        this.saveCart(filtered);
        return filtered;
    }

    clearCart() {
        this.saveCart([]);
        return [];
    }

    getCartTotal() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Orders Operations
    getOrders() {
        const orders = localStorage.getItem('orders');
        return orders ? JSON.parse(orders) : [];
    }

    saveOrders(orders) {
        localStorage.setItem('orders', JSON.stringify(orders));
    }

    addOrder(cartItems, total, paymentMethod = 'cash') {
        const orders = this.getOrders();
        const now = new Date();
        
        // Format date as YYYY-MM-DD using local time
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        const date = `${year}-${month}-${day}`;
        
        // Format time as HH:MM:SS using local time
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        const seconds = String(now.getSeconds()).padStart(2, '0');
        const time = `${hours}:${minutes}:${seconds}`;
        
        const order = {
            id: orders.length > 0 ? Math.max(...orders.map(o => o.id)) + 1 : 1,
            date: date,
            time: time,
            items: cartItems.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity
            })),
            total: total,
            paymentMethod: paymentMethod, // 'cash' or 'upi'
            timestamp: now.getTime()
        };
        orders.push(order);
        this.saveOrders(orders);
        return order;
    }

    getOrdersByMonth(year, month) {
        const orders = this.getOrders();
        return orders.filter(order => {
            // Use timestamp if available, otherwise parse the date string
            let orderDate;
            if (order.timestamp) {
                orderDate = new Date(order.timestamp);
            } else if (order.date) {
                // Parse date string (YYYY-MM-DD) and create date in local timezone
                const [y, m, d] = order.date.split('-').map(Number);
                orderDate = new Date(y, m - 1, d); // month is 0-indexed
            } else {
                return false;
            }
            return orderDate.getFullYear() === year && orderDate.getMonth() === month;
        });
    }

    // Statistics
    getSalesStats(orders) {
        const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
        const totalOrders = orders.length;
        const avgOrder = totalOrders > 0 ? totalSales / totalOrders : 0;
        
        return {
            totalSales: totalSales.toFixed(2),
            totalOrders: totalOrders,
            avgOrder: avgOrder.toFixed(2)
        };
    }
}

// Initialize Database
const db = new Database();

// Global State
let currentEditingId = null;

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    initializeTabs();
    loadMenu();
    loadCart();
    loadManageMenu();
    
    // Form submission
    document.getElementById('menu-form').addEventListener('submit', handleMenuFormSubmit);
});

// Tab Navigation
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding content
            button.classList.add('active');
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

// Menu Functions
function loadMenu() {
    const menuGrid = document.getElementById('menu-grid');
    const menuItems = db.getMenuItems();
    
    menuGrid.innerHTML = '';
    
    if (menuItems.length === 0) {
        menuGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;">No menu items available. Add items from the Manage Menu tab.</p>';
        return;
    }
    
    menuItems.forEach(item => {
        const menuItemCard = document.createElement('div');
        menuItemCard.className = 'menu-item';
        menuItemCard.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop'">
            <h3>${item.name}</h3>
            <p class="price">₹${item.price.toFixed(2)}</p>
        `;
        menuItemCard.addEventListener('click', () => addToCart(item.id));
        menuGrid.appendChild(menuItemCard);
    });
}

// Cart Functions
function loadCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cart = db.getCart();
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }
    
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.innerHTML = `
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toFixed(2)} each</p>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="item-total">₹${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItemDiv);
    });
    
    const total = db.getCartTotal();
    cartTotal.textContent = total.toFixed(2);
}

function addToCart(itemId) {
    db.addToCart(itemId, 1);
    loadCart();
    // Show notification
    showNotification('Item added to cart!');
}

function updateQuantity(itemId, newQuantity) {
    if (newQuantity < 0) return;
    db.updateCartItemQuantity(itemId, newQuantity);
    loadCart();
}

function removeFromCart(itemId) {
    db.removeFromCart(itemId);
    loadCart();
    showNotification('Item removed from cart!');
}

function clearCart() {
    if (db.getCart().length === 0) {
        showNotification('Cart is already empty!');
        return;
    }
    if (confirm('Are you sure you want to clear the cart?')) {
        db.clearCart();
        loadCart();
        showNotification('Cart cleared!');
    }
}

// Manage Menu Functions
function loadManageMenu() {
    const manageList = document.getElementById('manage-menu-list');
    const menuItems = db.getMenuItems();
    
    manageList.innerHTML = '';
    
    if (menuItems.length === 0) {
        manageList.innerHTML = '<p style="text-align: center; padding: 20px; color: #999;">No menu items. Add your first item below.</p>';
        return;
    }
    
    menuItems.forEach(item => {
        const manageItemDiv = document.createElement('div');
        manageItemDiv.className = 'manage-item';
        manageItemDiv.innerHTML = `
            <div class="manage-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toFixed(2)}</p>
            </div>
            <div class="manage-item-actions">
                <button class="btn-edit" onclick="editMenuItem(${item.id})">Edit</button>
                <button class="btn-delete" onclick="deleteMenuItem(${item.id})">Delete</button>
            </div>
        `;
        manageList.appendChild(manageItemDiv);
    });
}

function handleMenuFormSubmit(e) {
    e.preventDefault();
    
    const name = document.getElementById('item-name').value;
    const price = document.getElementById('item-price').value;
    const image = document.getElementById('item-image').value;
    
    if (currentEditingId) {
        db.updateMenuItem(currentEditingId, { name, price, image });
        showNotification('Menu item updated successfully!');
        currentEditingId = null;
    } else {
        db.addMenuItem({ name, price, image });
        showNotification('Menu item added successfully!');
    }
    
    resetForm();
    loadMenu();
    loadManageMenu();
}

function editMenuItem(id) {
    const item = db.getMenuItemById(id);
    if (!item) return;
    
    document.getElementById('item-id').value = id;
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-price').value = item.price;
    document.getElementById('item-image').value = item.image;
    
    currentEditingId = id;
    
    // Scroll to form
    document.querySelector('.menu-form').scrollIntoView({ behavior: 'smooth' });
}

function deleteMenuItem(id) {
    const item = db.getMenuItemById(id);
    if (!item) return;
    
    if (confirm(`Are you sure you want to delete "${item.name}"?`)) {
        db.deleteMenuItem(id);
        loadMenu();
        loadManageMenu();
        showNotification('Menu item deleted!');
    }
}

function resetForm() {
    document.getElementById('menu-form').reset();
    document.getElementById('item-id').value = '';
    currentEditingId = null;
}

// Payment Functions
let paymentCheckInterval = null;
let paymentTimeout = null;
let selectedPaymentMethod = null; // 'cash' or 'upi'
let upiPaymentDetected = false; // Track if UPI payment has been detected

function generateUPIPaymentString(amount, upiId, merchantName) {
    // UPI Payment String Format
    // Format: upi://pay?pa=<UPI_ID>&am=<AMOUNT>&cu=<CURRENCY>&tn=<TRANSACTION_NOTE>
    const formattedAmount = parseFloat(amount).toFixed(2);
    const merchant = merchantName || 'Restaurant Payment';
    
    // Build UPI payment string
    const upiString = `upi://pay?pa=${encodeURIComponent(upiId)}&am=${formattedAmount}&cu=INR&tn=${encodeURIComponent(merchant)}`;
    
    return upiString;
}

function updatePaymentStatus(status, message) {
    const statusDot = document.querySelector('#status-indicator .status-dot');
    const statusText = document.querySelector('#status-indicator .status-text');
    const completeBtn = document.getElementById('complete-payment-btn');
    
    if (statusDot && statusText) {
        // Remove all status classes
        statusDot.classList.remove('success', 'failed');
        statusText.classList.remove('success', 'failed');
        
        // Add current status class
        if (status === 'waiting') {
            statusDot.classList.remove('success', 'failed');
            statusText.classList.remove('success', 'failed');
            statusDot.style.background = '#ff9800';
            statusText.style.color = '#fff';
        } else if (status === 'success') {
            statusDot.classList.add('success');
            statusText.classList.add('success');
        } else if (status === 'failed') {
            statusDot.classList.add('failed');
            statusText.classList.add('failed');
        }
        
        statusText.textContent = message;
    }
    
    // Show/hide complete payment button
    if (completeBtn) {
        if (status === 'success') {
            completeBtn.style.display = 'block';
            // Automatically complete payment after 1 second
            setTimeout(() => {
                completePayment();
            }, 1000);
        } else {
            completeBtn.style.display = 'none';
        }
    }
}

function startPaymentMonitoring() {
    // Clear any existing intervals/timeouts
    if (paymentCheckInterval) {
        clearInterval(paymentCheckInterval);
    }
    if (paymentTimeout) {
        clearTimeout(paymentTimeout);
    }
    
    // REMOVED: Auto-detection timeout - payment completion is now manual
    // User must click "Confirm Payment Received" button after receiving payment
}

function startUPIPaymentMonitoring() {
    // Clear any existing monitoring
    stopUPIPaymentMonitoring();
    
    // Reset detection status
    upiPaymentDetected = false;
    
    // In a real application, this would:
    // 1. Poll payment gateway API
    // 2. Listen for webhook events
    // 3. Check server for payment status
    
    // For demo: Simulate checking payment status every 3 seconds
    // In production, replace this with actual API calls
    paymentCheckInterval = setInterval(() => {
        checkUPIPaymentStatus();
    }, 3000);
}

function stopUPIPaymentMonitoring() {
    if (paymentCheckInterval) {
        clearInterval(paymentCheckInterval);
        paymentCheckInterval = null;
    }
}

function checkUPIPaymentStatus() {
    // In a real application, this would check with payment gateway:
    /*
    fetch('/api/payment/check-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transactionId: currentTransactionId })
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'success' && !upiPaymentDetected) {
            detectUPIPayment();
        }
    })
    .catch(error => {
        console.error('Payment status check error:', error);
    });
    */
    
    // For demo purposes, this function is called but doesn't auto-detect
    // User can click "Payment Received ✓" button to manually trigger detection
}

function detectUPIPayment() {
    // This function is called when payment is detected
    // Can be triggered by:
    // 1. Payment gateway webhook callback
    // 2. API polling response
    // 3. Manual button click (for demo)
    // 4. Server-sent event (SSE)
    
    if (upiPaymentDetected) {
        return; // Already processed
    }
    
    if (selectedPaymentMethod !== 'upi') {
        return; // Not UPI payment
    }
    
    const total = db.getCartTotal();
    const cart = db.getCart();
    
    if (cart.length === 0 || total <= 0) {
        return;
    }
    
    // Mark as detected
    upiPaymentDetected = true;
    
    // Stop monitoring
    stopUPIPaymentMonitoring();
    
    // Update detection indicator
    const detectionIndicator = document.querySelector('.detection-indicator');
    const detectionText = document.querySelector('.detection-text');
    const detectionDot = document.querySelector('.detection-dot');
    const btnPaymentReceived = document.getElementById('btn-payment-received');
    
    if (detectionText) {
        detectionText.textContent = 'Payment received!';
    }
    
    if (detectionDot) {
        detectionDot.classList.add('success');
        detectionDot.style.background = '#4CAF50';
    }
    
    if (btnPaymentReceived) {
        btnPaymentReceived.style.display = 'none';
    }
    
    // Show notification
    showUPIPaymentNotification(total);
    
    // Automatically complete payment after short delay
    setTimeout(() => {
        completePayment();
    }, 1500);
}

function stopPaymentMonitoring() {
    if (paymentCheckInterval) {
        clearInterval(paymentCheckInterval);
        paymentCheckInterval = null;
    }
    if (paymentTimeout) {
        clearTimeout(paymentTimeout);
        paymentTimeout = null;
    }
}

function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    
    // Update button styles
    const buttons = document.querySelectorAll('.payment-method-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Find and activate selected button
    buttons.forEach(btn => {
        if (btn.getAttribute('onclick').includes(`'${method}'`)) {
            btn.classList.add('active');
        }
    });
    
    // Show appropriate section
    const methodSelection = document.getElementById('payment-method-selection');
    const cashSection = document.getElementById('cash-payment-section');
    const upiSection = document.getElementById('upi-payment-section');
    const completeBtn = document.getElementById('complete-payment-btn');
    
    if (method === 'cash') {
        methodSelection.style.display = 'none';
        cashSection.style.display = 'block';
        upiSection.style.display = 'none';
        
        const total = db.getCartTotal();
        document.getElementById('cash-payment-total').textContent = total.toFixed(2);
        
        // Show complete button for cash
        if (completeBtn) {
            completeBtn.style.display = 'block';
            completeBtn.textContent = 'Confirm Cash Payment ✓';
        }
    } else if (method === 'upi') {
        methodSelection.style.display = 'none';
        cashSection.style.display = 'none';
        upiSection.style.display = 'block';
        
        const total = db.getCartTotal();
        document.getElementById('upi-payment-total').textContent = total.toFixed(2);
        
        // Reset UPI payment detection
        upiPaymentDetected = false;
        
        // Generate UPI QR code
        generateUPIQRCode(total);
        
        // Start UPI payment monitoring
        startUPIPaymentMonitoring();
        
        // Show detection indicator
        const detectionIndicator = document.querySelector('.detection-indicator');
        const detectionText = document.querySelector('.detection-text');
        const detectionDot = document.querySelector('.detection-dot');
        const btnPaymentReceived = document.getElementById('btn-payment-received');
        
        if (detectionIndicator && detectionText && detectionDot) {
            detectionIndicator.style.display = 'flex';
            detectionText.textContent = 'Waiting for UPI payment...';
            detectionDot.classList.remove('success');
            detectionDot.style.background = '#ff9800';
        }
        
        if (btnPaymentReceived) {
            btnPaymentReceived.style.display = 'inline-block';
        }
        
        // Hide complete button initially - will show automatically when payment detected
        if (completeBtn) {
            completeBtn.style.display = 'none';
        }
    }
}

function generateUPIQRCode(total) {
    const qrCodeDiv = document.getElementById('qrcode');
    if (!qrCodeDiv) return;
    
    // Get UPI ID from display or use default
    const upiIdElement = document.getElementById('upi-id-display');
    const upiId = upiIdElement ? upiIdElement.textContent.trim() : 'hmrohith31@okaxis';
    
    // Generate UPI Payment String
    const upiPaymentString = generateUPIPaymentString(total, upiId, 'Restaurant Billing System');
    
    qrCodeDiv.innerHTML = '<div class="qr-placeholder"><p>Generating QR Code...</p></div>';
    
    setTimeout(() => {
        qrCodeDiv.innerHTML = '';
        try {
            if (typeof QRCode !== 'undefined') {
                new QRCode(qrCodeDiv, {
                    text: upiPaymentString,
                    width: 250,
                    height: 250,
                    colorDark: '#000000',
                    colorLight: '#ffffff',
                    correctLevel: QRCode.CorrectLevel.H
                });
            } else {
                qrCodeDiv.innerHTML = `
                    <div style="width: 250px; height: 250px; background: #f0f0f0; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 2px solid #ddd; border-radius: 10px; margin: 0 auto;">
                        <div style="font-size: 24px; margin-bottom: 10px;">📱</div>
                        <p style="text-align: center; color: #666; padding: 10px;">UPI QR Code</p>
                        <p style="text-align: center; color: #333; font-weight: bold; font-size: 18px;">₹${total.toFixed(2)}</p>
                    </div>
                `;
            }
        } catch (error) {
            console.error('QR Code generation error:', error);
            qrCodeDiv.innerHTML = `
                <div style="width: 250px; height: 250px; background: #f0f0f0; display: flex; flex-direction: column; align-items: center; justify-content: center; border: 2px solid #ddd; border-radius: 10px; margin: 0 auto;">
                    <p style="text-align: center; color: #666; padding: 20px;">Amount: ₹${total.toFixed(2)}</p>
                </div>
            `;
        }
    }, 100);
}

function checkPaymentStatus() {
    // This would be called to check payment status with backend
    // For now, it's a placeholder for real implementation
    
    // Example API call (commented out):
    /*
    fetch('/api/payment/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: currentOrderId })
    })
    .then(response => response.json())
    .then(data => {
        if (data.status === 'completed') {
            detectPaymentCompletion();
        } else if (data.status === 'failed') {
            updatePaymentStatus('failed', 'Payment failed');
            stopPaymentMonitoring();
        }
    })
    .catch(error => {
        console.error('Payment status check error:', error);
    });
    */
}

function showPayment() {
    const cart = db.getCart();
    if (cart.length === 0) {
        showNotification('Cart is empty! Add items to cart first.');
        return;
    }
    
    // Reset payment method selection
    selectedPaymentMethod = null;
    
    // Show payment method selection
    const methodSelection = document.getElementById('payment-method-selection');
    const cashSection = document.getElementById('cash-payment-section');
    const upiSection = document.getElementById('upi-payment-section');
    const completeBtn = document.getElementById('complete-payment-btn');
    
    // Show method selection, hide payment sections
    if (methodSelection) {
        methodSelection.style.display = 'block';
    }
    if (cashSection) {
        cashSection.style.display = 'none';
    }
    if (upiSection) {
        upiSection.style.display = 'none';
    }
    if (completeBtn) {
        completeBtn.style.display = 'none';
    }
    
    // Clear any active button styles
    const buttons = document.querySelectorAll('.payment-method-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show modal
    const modal = document.getElementById('payment-modal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function copyUPIId() {
    const upiIdElement = document.getElementById('upi-id-display');
    if (upiIdElement) {
        const upiId = upiIdElement.textContent.trim();
        
        // Copy to clipboard
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(upiId).then(() => {
                showNotification('UPI ID copied to clipboard!');
            }).catch(err => {
                console.error('Failed to copy:', err);
                // Fallback for older browsers
                copyToClipboardFallback(upiId);
            });
        } else {
            // Fallback for older browsers
            copyToClipboardFallback(upiId);
        }
    }
}

function copyToClipboardFallback(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
        showNotification('UPI ID copied to clipboard!');
    } catch (err) {
        console.error('Failed to copy:', err);
        showNotification('Failed to copy UPI ID. Please copy manually.');
    }
    
    document.body.removeChild(textArea);
}

function closePayment() {
    const modal = document.getElementById('payment-modal');
    if (modal) {
        modal.style.display = 'none';
    }
    
    // Stop payment monitoring
    stopPaymentMonitoring();
    stopUPIPaymentMonitoring();
    
    // Reset payment method selection
    selectedPaymentMethod = null;
    upiPaymentDetected = false;
    
    // Hide UPI payment notification
    hideUPIPaymentNotification();
    
    // Reset UI to show method selection
    const methodSelection = document.getElementById('payment-method-selection');
    const cashSection = document.getElementById('cash-payment-section');
    const upiSection = document.getElementById('upi-payment-section');
    const completeBtn = document.getElementById('complete-payment-btn');
    
    if (methodSelection) {
        methodSelection.style.display = 'block';
    }
    if (cashSection) {
        cashSection.style.display = 'none';
    }
    if (upiSection) {
        upiSection.style.display = 'none';
    }
    if (completeBtn) {
        completeBtn.style.display = 'none';
        completeBtn.disabled = false;
        completeBtn.style.opacity = '1';
        completeBtn.style.cursor = 'pointer';
    }
    
    // Reset detection indicator
    const detectionText = document.querySelector('.detection-text');
    const detectionDot = document.querySelector('.detection-dot');
    const btnPaymentReceived = document.getElementById('btn-payment-received');
    
    if (detectionText) {
        detectionText.textContent = 'Waiting for UPI payment...';
    }
    
    if (detectionDot) {
        detectionDot.classList.remove('success');
        detectionDot.style.background = '#ff9800';
    }
    
    if (btnPaymentReceived) {
        btnPaymentReceived.style.display = 'none';
    }
    
    // Clear QR code when closing and reset placeholder
    const qrCodeDiv = document.getElementById('qrcode');
    if (qrCodeDiv) {
        qrCodeDiv.innerHTML = '<div class="qr-placeholder"><p>Loading QR Code...</p></div>';
    }
    
    // Clear button styles
    const buttons = document.querySelectorAll('.payment-method-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
    });
}

function showUPIPaymentNotification(amount) {
    const upiStatusDiv = document.getElementById('upi-payment-status');
    const notificationAmount = document.getElementById('upi-notification-amount');
    
    if (upiStatusDiv && notificationAmount) {
        notificationAmount.textContent = amount.toFixed(2);
        upiStatusDiv.style.display = 'block';
        
        // Also show a toast notification
        showNotification(`💰 UPI Payment of ₹${amount.toFixed(2)} received!`, 'success');
    }
}

function hideUPIPaymentNotification() {
    const upiStatusDiv = document.getElementById('upi-payment-status');
    if (upiStatusDiv) {
        upiStatusDiv.style.display = 'none';
    }
}

function completePayment() {
    // Check if payment method is selected
    if (!selectedPaymentMethod) {
        showNotification('Please select a payment method first!');
        return;
    }
    
    // Stop payment monitoring
    stopPaymentMonitoring();
    
    const cart = db.getCart();
    
    if (!cart || cart.length === 0) {
        showNotification('Cart is empty! Cannot process payment.');
        closePayment();
        return;
    }
    
    const total = db.getCartTotal();
    
    if (total <= 0) {
        showNotification('Invalid payment amount!');
        return;
    }
    
    // Get the complete payment button
    const completeBtn = document.getElementById('complete-payment-btn');
    const originalText = completeBtn ? completeBtn.textContent : 'Confirm Payment Received ✓';
    
    // Disable button to prevent double-clicking
    if (completeBtn) {
        completeBtn.disabled = true;
        completeBtn.textContent = 'Processing...';
        completeBtn.style.opacity = '0.6';
        completeBtn.style.cursor = 'not-allowed';
    }
    
    try {
        // If UPI payment and not already detected, show notification
        if (selectedPaymentMethod === 'upi' && !upiPaymentDetected) {
            showUPIPaymentNotification(total);
        }
        
        // Save order to database with payment method
        db.addOrder(cart, total, selectedPaymentMethod);
        
        // Clear cart after successful order save
        db.clearCart();
        
        // Refresh cart display
        loadCart();
        
        // Show success notification with payment method
        const methodName = selectedPaymentMethod === 'cash' ? 'Cash' : 'UPI';
        
        // For UPI, show enhanced notification (if not already shown by detectUPIPayment)
        if (selectedPaymentMethod === 'upi') {
            // If automatically detected, notification already shown
            if (!upiPaymentDetected) {
                setTimeout(() => {
                    showNotification(`✅ UPI payment of ₹${total.toFixed(2)} completed successfully! Order saved.`, 'success');
                }, 500);
            }
        } else {
            showNotification(`${methodName} payment of ₹${total.toFixed(2)} completed successfully! Order saved.`);
        }
        
        // Close modal after a short delay
        setTimeout(() => {
            closePayment();
            
            // Reset button state
            if (completeBtn) {
                completeBtn.disabled = false;
                completeBtn.textContent = originalText;
                completeBtn.style.opacity = '1';
                completeBtn.style.cursor = 'pointer';
            }
            
            // Switch to menu tab to show empty cart message
            setTimeout(() => {
                const menuTab = document.querySelector('[data-tab="menu"]');
                if (menuTab) {
                    menuTab.click();
                }
            }, 300);
        }, 2500);
        
    } catch (error) {
        console.error('Payment processing error:', error);
        showNotification('Error processing payment. Please try again.');
        
        // Reset button state on error
        if (completeBtn) {
            completeBtn.disabled = false;
            completeBtn.textContent = originalText;
            completeBtn.style.opacity = '1';
            completeBtn.style.cursor = 'pointer';
        }
    }
}

// Print Bill
function printBill() {
    const cart = db.getCart();
    if (cart.length === 0) {
        showNotification('Cart is empty! Nothing to print.');
        return;
    }
    
    const total = db.getCartTotal();
    const now = new Date();
    
    let printContent = `
        <div class="print-bill" style="padding: 20px; font-family: Arial, sans-serif;">
            <h2 style="text-align: center; margin-bottom: 20px;">Restaurant Bill</h2>
            <p><strong>Date:</strong> ${now.toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${now.toLocaleTimeString()}</p>
            <hr style="margin: 20px 0;">
            <table style="width: 100%; border-collapse: collapse;">
                <thead>
                    <tr>
                        <th style="text-align: left; padding: 8px; border-bottom: 2px solid #333;">Item</th>
                        <th style="text-align: center; padding: 8px; border-bottom: 2px solid #333;">Qty</th>
                        <th style="text-align: right; padding: 8px; border-bottom: 2px solid #333;">Price</th>
                        <th style="text-align: right; padding: 8px; border-bottom: 2px solid #333;">Total</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    cart.forEach(item => {
        printContent += `
            <tr>
                <td style="padding: 8px;">${item.name}</td>
                <td style="text-align: center; padding: 8px;">${item.quantity}</td>
                <td style="text-align: right; padding: 8px;">₹${item.price.toFixed(2)}</td>
                <td style="text-align: right; padding: 8px;">₹${(item.price * item.quantity).toFixed(2)}</td>
            </tr>
        `;
    });
    
    printContent += `
                </tbody>
            </table>
            <hr style="margin: 20px 0;">
            <div style="text-align: right; font-size: 1.2em; font-weight: bold;">
                Total: ₹${total.toFixed(2)}
            </div>
            <p style="text-align: center; margin-top: 30px; color: #666;">Thank you for your order!</p>
        </div>
    `;
    
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>Bill Print</title>
                <style>
                    body { margin: 0; padding: 20px; }
                    @media print {
                        body { padding: 0; }
                    }
                </style>
            </head>
            <body>${printContent}</body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// Reports Functions
function generateReport() {
    const monthInput = document.getElementById('report-month').value;
    
    if (!monthInput) {
        showNotification('Please select a month!');
        return;
    }
    
    const [year, month] = monthInput.split('-').map(Number);
    const orders = db.getOrdersByMonth(year, month - 1); // month is 0-indexed in JS
    
    // Update statistics
    const stats = db.getSalesStats(orders);
    document.getElementById('total-sales').textContent = stats.totalSales;
    document.getElementById('total-orders').textContent = stats.totalOrders;
    document.getElementById('avg-order').textContent = stats.avgOrder;
    
    // Update table
    const tbody = document.getElementById('report-tbody');
    tbody.innerHTML = '';
    
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 20px; color: #999;">No orders found for this month.</td></tr>';
        return;
    }
    
    orders.forEach(order => {
        const tr = document.createElement('tr');
        const itemsList = order.items.map(item => `${item.name} (${item.quantity}x)`).join(', ');
        tr.innerHTML = `
            <td>${order.date}</td>
            <td>${order.time}</td>
            <td>${itemsList}</td>
            <td>₹${order.total.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });
}

function resetSalesReport() {
    // Get total orders count for confirmation
    const allOrders = db.getOrders();
    const totalOrders = allOrders.length;
    const totalAmount = allOrders.reduce((sum, order) => sum + order.total, 0);
    
    if (totalOrders === 0) {
        showNotification('No sales data to reset!', 'info');
        return;
    }
    
    // Confirmation dialog
    const confirmMessage = `Are you sure you want to reset all sales data?\n\nThis will permanently delete:\n- ${totalOrders} order(s)\n- Total sales: ₹${totalAmount.toFixed(2)}\n\nThis action cannot be undone!`;
    
    if (!confirm(confirmMessage)) {
        return; // User cancelled
    }
    
    // Double confirmation for safety
    if (!confirm('⚠️ FINAL WARNING: This will delete ALL sales records permanently!\n\nAre you absolutely sure you want to proceed?')) {
        return; // User cancelled again
    }
    
    try {
        // Clear all orders from database
        db.saveOrders([]);
        
        // Reset report display
        document.getElementById('total-sales').textContent = '0';
        document.getElementById('total-orders').textContent = '0';
        document.getElementById('avg-order').textContent = '0';
        document.getElementById('report-tbody').innerHTML = '<tr><td colspan="4" style="text-align: center; padding: 20px; color: #999;">No orders found.</td></tr>';
        
        // Reset month input
        document.getElementById('report-month').value = '';
        
        // Show success notification
        showNotification(`Successfully reset all sales data! Deleted ${totalOrders} order(s) worth ₹${totalAmount.toFixed(2)}.`, 'success');
        
    } catch (error) {
        console.error('Error resetting sales report:', error);
        showNotification('Error resetting sales report. Please try again.', 'error');
    }
}

// Notification Function
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    
    // Set background color based on type
    let bgColor = '#4CAF50'; // Default success
    if (type === 'success') {
        bgColor = '#4CAF50';
    } else if (type === 'error') {
        bgColor = '#f44336';
    } else if (type === 'warning') {
        bgColor = '#ff9800';
    } else {
        bgColor = '#2196F3';
    }
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
        max-width: 350px;
    `;
    notification.textContent = message;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => {
            document.body.removeChild(notification);
            document.head.removeChild(style);
        }, 300);
    }, 3000);
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('payment-modal');
    if (event.target === modal) {
        closePayment();
    }
}

