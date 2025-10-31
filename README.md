# Atlanta Meet and Greet Website

A professional, conversion-optimized landing page for Dr. Stephen Akintayo's Atlanta Meet and Greet event.

## 🎯 Features

- **Hero Section** - Eye-catching banner with event details and primary CTAs
- **Live Countdown Timer** - Real-time countdown to November 9th, 2025, 4:00 PM CST
- **Registration Form** - Integrated with MailingBoss for seamless attendee registration
- **Volunteer Sign-up** - WhatsApp integration for volunteer coordination
- **About Section** - Information about Dr. Stephen Akintayo and the Foundation
- **Event Details** - What attendees can expect from the event
- **Responsive Design** - Optimized for mobile, tablet, and desktop devices
- **Smooth Animations** - Professional scroll animations and interactions

## 🚀 Getting Started

### Quick Start

1. Simply open `index.html` in any modern web browser
2. No build process or installation required!

### Local Development

You can use any local web server. Here are a few options:

**Option 1: Python (if installed)**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Option 2: Node.js (if installed)**
```bash
npx serve
```

**Option 3: VS Code Live Server Extension**
- Install "Live Server" extension
- Right-click on `index.html` and select "Open with Live Server"

Then visit: `http://localhost:8000` (or the port shown in your terminal)

## 📁 File Structure

```
atlanta/
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── images/
│   └── atlanta.jpg     # Event poster image
└── README.md           # This file
```

## 🎨 Technology Stack

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework (via CDN)
- **Vanilla JavaScript** - No dependencies, pure JS
- **MailingBoss API** - Form submission integration

## 🔧 Configuration

### Event Date/Time
To change the event date, edit the countdown timer in `script.js`:

```javascript
const eventDate = new Date('2025-11-09T16:00:00-06:00');
```

### MailingBoss Integration
The registration form is embedded directly from MailingBoss using an iframe:
```html
<iframe src="https://app.mailingboss.com/lists/69048c5fb76e0/subscribe" width="100%" height="600"></iframe>
```

**Benefits:**
- Direct integration - no API configuration needed
- All form styling and validation managed by MailingBoss
- Submissions go directly to your MailingBoss list
- Updates to the form in MailingBoss reflect automatically

## 🎯 Conversion Optimization Features

1. **Clear Value Proposition** - FREE event messaging
2. **Multiple CTAs** - Register buttons throughout the page
3. **Social Proof Elements** - Foundation credibility
4. **Urgency Indicators** - Live countdown timer
5. **Low Friction Registration** - Simple, focused form
6. **Mobile-First Design** - Optimized for all devices
7. **Trust Signals** - Professional design and branding

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 767px
- **Tablet**: 768px - 1023px
- **Desktop**: 1024px+

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📧 Contact

- Website: [www.stephenakintayo.com](https://www.stephenakintayo.com)
- WhatsApp: +1 (281) 505-0527

## 📝 Customization Tips

### Colors
Edit the Tailwind config in `index.html`:
```javascript
colors: {
    primary: '#DC2626',    // Red
    secondary: '#F97316',  // Orange
    accent: '#FCD34D',     // Gold
}
```

### Fonts
Currently using:
- **Headings**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

Change in the Google Fonts link in `index.html`.

### Content
All content can be edited directly in `index.html`. The structure is well-commented for easy navigation.

## 🚢 Deployment

### Option 1: Netlify (Recommended)
1. Drag and drop the folder to [Netlify Drop](https://app.netlify.com/drop)
2. Done! Your site is live.

### Option 2: GitHub Pages
1. Create a GitHub repository
2. Push the files
3. Enable GitHub Pages in repository settings
4. Select the main branch as source

### Option 3: Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Option 4: Traditional Hosting
Upload all files via FTP to your web hosting provider.

## 📊 Performance

- **Lighthouse Score**: Optimized for 90+ scores
- **Load Time**: < 2 seconds (with image optimization)
- **Mobile-Friendly**: Fully responsive

## 🔒 Privacy & Security

- Form submissions use HTTPS
- No sensitive data stored locally
- Compliant with basic data protection practices

## 📄 License

© 2025 Stephen Akintayo Foundation. All rights reserved.

---

**Need help?** Contact the development team or visit the [Stephen Akintayo Foundation](https://www.stephenakintayo.com) website.
