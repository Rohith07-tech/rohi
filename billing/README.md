# Restaurant Billing System

A modern, fully-functional restaurant billing system built with HTML, CSS, and JavaScript. Features include menu management, shopping cart, payment processing (Cash & UPI), sales reports, and more.

## Features

- 🍽️ **Menu Management** - Add, edit, and delete menu items
- 🛒 **Shopping Cart** - Add items, adjust quantities, view total
- 💳 **Payment Options** - Support for Cash and UPI payments
- 📊 **Sales Reports** - Monthly sales reports with statistics
- 💾 **Local Storage** - All data persisted in browser localStorage
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Modern UI** - Beautiful, user-friendly interface

## Getting Started

### Local Setup

1. Clone or download this repository
2. Open `index.html` in a web browser
3. That's it! No build process required.

### File Structure

```
billing/
├── index.html      # Main HTML file
├── styles.css      # All styles
├── script.js       # All JavaScript functionality
└── README.md       # This file
```

## Deployment Options

### GitHub Pages (Recommended)

1. Create a new repository on GitHub
2. Upload all files to the repository
3. Go to Settings > Pages
4. Select the main branch as source
5. Your site will be live at `https://username.github.io/repository-name`

### Netlify

1. Create an account at [Netlify](https://netlify.com)
2. Drag and drop the folder or connect your Git repository
3. Your site will be deployed automatically

### Vercel

1. Create an account at [Vercel](https://vercel.com)
2. Import your Git repository or upload the folder
3. Deploy with one click

### Other Static Hosting

Any static hosting service will work:
- Firebase Hosting
- AWS S3 + CloudFront
- Cloudflare Pages
- Surge.sh

## Usage

### Menu Management
- Go to "Manage Menu" tab
- Add new items with name, price, and image URL
- Edit or delete existing items

### Processing Orders
1. Select items from the Menu tab
2. View cart in the Cart tab
3. Click "Pay Now" to process payment
4. Select payment method (Cash or UPI)
5. Complete the payment

### Viewing Reports
- Go to "Sales Report" tab
- Select a month
- Click "Generate Report" to view statistics

## Important Notes

### Data Storage
- All data is stored in browser `localStorage`
- Data persists between sessions but is browser-specific
- For multi-device access, consider integrating a backend

### Payment Processing
- UPI payments are simulated (no real payment gateway)
- In production, integrate with payment gateways like Razorpay, Paytm, etc.
- Update the `detectUPIPayment()` function to connect to real payment APIs

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- LocalStorage support required

## Customization

### Change UPI ID
Edit the UPI ID in `index.html` (line 182):
```html
<span class="upi-id" id="upi-id-display">your-upi-id@okaxis</span>
```

### Change Default Menu Items
Edit the `defaultMenu` array in `script.js` (lines 11-16)

### Modify Colors/Styles
Edit `styles.css` to customize the appearance

## Security Considerations

⚠️ **Important for Production:**
- This is a client-side application with no backend
- All data is stored locally in the browser
- No user authentication - anyone with access can modify data
- For production use, consider:
  - Adding user authentication
  - Implementing a backend API
  - Using a real database
  - Adding input validation and sanitization

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- localStorage API
- QRCode.js Library (CDN)

## License

Free to use and modify for personal or commercial projects.

## Support

For issues or questions, please check the code comments or create an issue in the repository.

---

**Note:** This application is designed for demonstration purposes. For production use, integrate proper backend services, authentication, and payment gateways.

