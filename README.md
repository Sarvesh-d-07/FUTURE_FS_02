# ShopMart - Modern E-commerce Website

A professional e-commerce website inspired by Walmart's design, featuring a modern UI with the same color palette and layout structure.

## 🎨 Design Features

- **Walmart-inspired Design**: Uses the same blue (#0071DC) and yellow (#FFC220) color palette
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations and hover effects
- **Hero Grid**: Promotional cards layout similar to Walmart's homepage
- **Product Grid**: Clean product display with pricing and options

## 🚀 Features

### Header Section
- **Logo**: ShopMart branding with yellow star icon
- **Search Bar**: Functional search with real-time filtering
- **Navigation**: Departments and Services dropdowns
- **Cart**: Shopping cart with item count and total

### Hero Section
- **Promotional Cards**: 8 different promotional cards with various themes
- **Color Variants**: Yellow, blue, and white card backgrounds
- **Prominent Card**: Large featured card for special promotions
- **Interactive Elements**: Hover effects and call-to-action buttons

### Products Section
- **Product Grid**: Responsive grid layout
- **Pricing Display**: Shows current price, original price (if on sale), and options
- **Add to Cart**: Functional cart system with quantity management
- **Search**: Real-time product search functionality

### Shopping Cart
- **Modal Cart**: Slide-in cart modal
- **Quantity Controls**: Add/remove items with quantity buttons
- **Total Calculation**: Automatic price calculation
- **Checkout**: Demo checkout process

## 📁 File Structure

```
e-commerce/
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── script.js           # JavaScript functionality
├── assets/             # Image assets folder
└── README.md           # Project documentation
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript**: Vanilla JS for functionality
- **Google Fonts**: Inter font family
- **Responsive Design**: Mobile-first approach

## 🎯 Key Features

### Color Palette
- **Primary Blue**: #0071DC (Walmart blue)
- **Accent Yellow**: #FFC220 (Walmart yellow)
- **Success Green**: #28a745 (for sales)
- **Danger Red**: #ff4757 (for rollbacks)
- **Neutral Grays**: #f8f9fa, #6c757d

### Responsive Breakpoints
- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

### Interactive Elements
- Hover effects on cards and buttons
- Smooth transitions and animations
- Real-time search filtering
- Cart quantity management
- Modal interactions

## 🚀 Getting Started

1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Explore** the website features:
   - Try the search functionality
   - Add items to cart
   - Test the responsive design
   - Interact with the hero cards

## 📱 Responsive Design

The website is fully responsive and includes:
- **Mobile Navigation**: Stacked layout for small screens
- **Flexible Grid**: Adapts to different screen sizes
- **Touch-Friendly**: Optimized for touch devices
- **Readable Text**: Appropriate font sizes for all devices

## 🎨 Customization

### Adding Products
Edit the `products` array in `script.js`:
```javascript
{
    id: 13,
    name: "Your Product Name",
    price: 29.99,
    originalPrice: 39.99, // Optional for sales
    image: "🛍️",
    category: "Category",
    options: "More options from $19.99"
}
```

### Changing Colors
Modify the CSS variables in `style.css`:
```css
:root {
    --primary-blue: #0071DC;
    --accent-yellow: #FFC220;
    --success-green: #28a745;
    --danger-red: #ff4757;
}
```

### Adding Images
Place your images in the `assets/` folder and update the HTML:
```html
<img src="assets/your-image.jpg" alt="Description">
```

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📄 License

This project is for educational and demonstration purposes.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

---

**Note**: This is a demo e-commerce website. No actual purchases will be processed. 