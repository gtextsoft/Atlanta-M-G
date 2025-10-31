# Testing Guide - Atlanta Meet and Greet Website

## 🧪 Comprehensive Testing Checklist

### Visual Testing

#### Hero Section
- [ ] Background image loads and displays correctly
- [ ] Text is readable with the overlay
- [ ] CTA buttons are prominent and clickable
- [ ] Button hover effects work
- [ ] Scroll indicator animates
- [ ] Responsive on mobile (text size adjusts)

#### Countdown Timer
- [ ] Timer displays correct countdown
- [ ] Updates every second
- [ ] Shows Days, Hours, Minutes, Seconds
- [ ] Responsive layout on mobile
- [ ] Background gradient displays properly

#### About Section
- [ ] Content is readable and well-formatted
- [ ] Image displays correctly
- [ ] Two-column layout on desktop
- [ ] Single column on mobile
- [ ] External link to stephenakintayo.com works

#### Event Details
- [ ] Three feature cards display
- [ ] Icons render correctly
- [ ] Cards have hover effects
- [ ] Responsive grid (3 cols → 1 col)
- [ ] Text is legible

#### Registration Form
- [ ] All form fields render
- [ ] Labels are clear
- [ ] Country code dropdown works
- [ ] Phone number formatting works
- [ ] Submit button is prominent
- [ ] Form validation works (required fields)
- [ ] Success/error messages display

#### Volunteer Section
- [ ] Content displays correctly
- [ ] WhatsApp link works and opens correctly
- [ ] CTA button is prominent
- [ ] Background gradient looks good

#### Footer
- [ ] Three-column layout on desktop
- [ ] Stacks on mobile
- [ ] All links work
- [ ] Contact info is visible
- [ ] Copyright notice displays

---

## 🔧 Functionality Testing

### Navigation & Scrolling
```
Test Steps:
1. Click "Register Now" button in hero
   ✓ Should scroll smoothly to registration form
   
2. Click "Volunteer" button
   ✓ Should scroll to volunteer section
   
3. Click footer links
   ✓ Should navigate to correct sections
   
4. Test scroll indicator in hero
   ✓ Should scroll to countdown section
```

### Countdown Timer
```
Test Steps:
1. Open website
   ✓ Timer should start immediately
   
2. Wait 5 seconds
   ✓ Timer should update continuously
   
3. Check date accuracy
   ✓ Should show correct time until Nov 9, 2025, 4pm CST
   
4. Inspect console
   ✓ No JavaScript errors
```

### Registration Form

#### Valid Submission Test
```
Test Steps:
1. Fill all fields with valid data:
   - Name: "John Doe"
   - Email: "john@example.com"
   - Prefix: "+1"
   - Phone: "2815050527"
   - State: "Georgia"
   
2. Click "Complete Registration"
   ✓ Button should show "Registering..."
   ✓ Button should be disabled during submission
   ✓ Success message should appear
   ✓ Form should reset after success
```

#### Validation Tests
```
Test 1: Empty Form
- Submit without filling any fields
✓ Should show error: "Please fill in all required fields"

Test 2: Invalid Email
- Enter email: "notanemail"
✓ Should show error: "Please enter a valid email address"

Test 3: Partial Phone Number
- Enter phone: "123"
✓ Should accept but validate length if needed

Test 4: XSS Prevention
- Enter script tags in name field
✓ Should be escaped/sanitized
```

### Phone Number Formatting
```
Test Steps:
1. Click in phone field
2. Type: "2815050527"
   ✓ Should format to: "(281) 505-0527"
   
3. Type more digits
   ✓ Should stop at 10 digits
```

### Links Testing
```
All External Links:
- [ ] https://www.stephenakintayo.com (opens in new tab)
- [ ] WhatsApp link: https://wa.me/12815050527 (opens WhatsApp)

All Internal Links:
- [ ] #register (scrolls to form)
- [ ] #volunteer (scrolls to volunteer section)
- [ ] #countdown (scrolls to countdown)
- [ ] #about (scrolls to about)
- [ ] #event-details (scrolls to details)
```

---

## 📱 Responsive Design Testing

### Mobile (320px - 767px)
```
Test Device: iPhone SE / Small Android
- [ ] Hero text is readable (not too large)
- [ ] Buttons are thumb-friendly (min 44px)
- [ ] Images scale correctly
- [ ] Form inputs are easy to tap
- [ ] No horizontal scrolling
- [ ] Countdown stacks nicely
- [ ] Cards stack in single column
```

### Tablet (768px - 1023px)
```
Test Device: iPad / Android Tablet
- [ ] Two-column layouts work
- [ ] Images scale proportionally
- [ ] Spacing looks balanced
- [ ] Forms are centered and readable
```

### Desktop (1024px+)
```
Test Device: Laptop / Desktop Monitor
- [ ] Full-width hero looks good
- [ ] Content is centered (not too wide)
- [ ] Multi-column layouts active
- [ ] Hover effects work on buttons
- [ ] Images are high quality
```

### Testing Tools
1. **Chrome DevTools**
   - F12 → Toggle device toolbar
   - Test multiple viewport sizes
   - Check responsive breakpoints

2. **Real Devices** (Recommended)
   - Test on actual phones/tablets
   - Check touch interactions
   - Verify loading speed

---

## 🌐 Cross-Browser Testing

### Chrome/Edge (Chromium)
- [ ] All features work
- [ ] Styles render correctly
- [ ] Animations smooth

### Firefox
- [ ] Form submission works
- [ ] Flexbox layouts correct
- [ ] Font rendering good

### Safari (Mac/iOS)
- [ ] Backdrop blur works
- [ ] Date parsing correct in countdown
- [ ] Smooth scrolling works
- [ ] Form autofill works

### Mobile Browsers
- [ ] Chrome Mobile (Android)
- [ ] Safari Mobile (iOS)
- [ ] Samsung Internet (if possible)

---

## ⚡ Performance Testing

### Speed Test
```
Tools:
1. PageSpeed Insights: https://pagespeed.web.dev
   Target: 90+ score

2. GTmetrix: https://gtmetrix.com
   Target: < 2s load time

3. WebPageTest: https://webpagetest.org
   Target: A grade
```

### Checklist
- [ ] Images load quickly
- [ ] No render-blocking resources
- [ ] JavaScript executes without delay
- [ ] Tailwind CSS loads from CDN
- [ ] Fonts load with font-display: swap
- [ ] No console errors

### Network Testing
```
Test on different connections:
- [ ] Fast 4G
- [ ] Slow 3G (throttle in DevTools)
- [ ] WiFi

Verify:
- Images still load
- Functionality works
- Layout doesn't break
```

---

## ♿ Accessibility Testing

### Keyboard Navigation
```
Test with TAB key only:
1. Tab through entire page
   ✓ All interactive elements focusable
   ✓ Focus indicator visible
   ✓ Logical tab order
   
2. Press Enter on links/buttons
   ✓ Actions trigger correctly
   
3. Form navigation
   ✓ Can fill form without mouse
   ✓ Can submit with Enter key
```

### Screen Reader Testing
```
Tools:
- NVDA (Windows - Free)
- JAWS (Windows - Paid)
- VoiceOver (Mac - Built-in)

Test:
- [ ] All images have alt text
- [ ] Form labels are announced
- [ ] Headings are hierarchical
- [ ] Links are descriptive
```

### Color Contrast
```
Tool: WebAIM Contrast Checker
https://webaim.org/resources/contrastchecker/

Check:
- [ ] Text on colored backgrounds (WCAG AA: 4.5:1)
- [ ] Button text contrast
- [ ] Form labels contrast
```

### ARIA & Semantics
- [ ] Proper HTML5 semantic tags used
- [ ] Form fields have labels
- [ ] Buttons have descriptive text
- [ ] Images have alt attributes

---

## 🔒 Security Testing

### Form Security
```
Test XSS Prevention:
1. Enter in name field: <script>alert('XSS')</script>
   ✓ Should be escaped, not executed
   
2. Enter in email: javascript:alert('XSS')
   ✓ Should be validated as invalid email
```

### HTTPS
```
After Deployment:
- [ ] Site loads on HTTPS
- [ ] No mixed content warnings
- [ ] SSL certificate valid
```

### Privacy
```
- [ ] No sensitive data in console.log
- [ ] Form data sent securely
- [ ] Privacy notice visible
```

---

## 📊 Analytics Testing

### Event Tracking (If implemented)
```
Test Google Analytics:
1. Open website
   ✓ PageView recorded
   
2. Submit form
   ✓ Event tracked: "Registration"
   
3. Click volunteer button
   ✓ Event tracked: "Volunteer Click"
```

---

## 🐛 Bug Testing Scenarios

### Edge Cases

#### Countdown Timer
```
Test Case: Past Event Date
1. Change date in script.js to past date
2. Reload page
   ✓ Should show "Event is Live!"
```

#### Form Submission
```
Test Case: Network Error
1. Go offline (disable network in DevTools)
2. Submit form
   ✓ Should show appropriate error message

Test Case: Slow Network
1. Throttle to Slow 3G
2. Submit form
   ✓ Loading state should show
   ✓ User should wait for response
```

#### Spam Prevention
```
Test Case: Rapid Submissions
1. Fill form
2. Submit multiple times quickly
   ✓ Button should disable after first click
   ✓ Duplicate submissions prevented
```

---

## 📝 User Acceptance Testing (UAT)

### Scenario 1: New Attendee Registration
```
As a new visitor:
1. I arrive at the website
2. I read about the event
3. I see the countdown timer
4. I scroll to the registration form
5. I fill out my details
6. I submit the form
7. I receive confirmation

✓ Journey should be smooth and intuitive
```

### Scenario 2: Volunteer Sign-up
```
As a potential volunteer:
1. I see the volunteer section
2. I understand what's required
3. I click the WhatsApp button
4. WhatsApp opens with the number
5. I send my information

✓ Process should be clear and easy
```

### Scenario 3: Mobile User
```
As a mobile user:
1. I receive a link via WhatsApp
2. I open it on my phone
3. The page loads quickly
4. Everything is readable
5. I can register easily on mobile

✓ Mobile experience should be excellent
```

---

## ✅ Pre-Launch Final Checklist

### Content
- [ ] All text is proofread (no typos)
- [ ] Event date/time is correct
- [ ] Contact information is accurate
- [ ] All links work
- [ ] Images are optimized

### Technical
- [ ] No console errors
- [ ] No broken links
- [ ] Forms submit correctly
- [ ] Mobile responsive
- [ ] Cross-browser compatible
- [ ] Fast loading speed
- [ ] HTTPS enabled (after deployment)

### SEO
- [ ] Meta title set
- [ ] Meta description set
- [ ] Open Graph tags set
- [ ] Favicon added (optional)

### Legal
- [ ] Privacy notice present
- [ ] Terms if needed
- [ ] Accessible to all users

---

## 🎯 Success Metrics

After launch, monitor:
- Page views
- Registration conversions
- Bounce rate
- Average time on page
- Mobile vs desktop traffic
- Form abandonment rate

**Target Conversion Rate: > 20%**
(20% of visitors should register)

---

## 🆘 Common Issues & Fixes

### Issue: Form not submitting
**Fix:** Check browser console, verify MailingBoss endpoint

### Issue: Countdown showing wrong time
**Fix:** Check timezone in script.js, verify user's timezone

### Issue: Images not loading
**Fix:** Check file paths, ensure case-sensitive names match

### Issue: Layout broken on mobile
**Fix:** Test Tailwind responsive classes, check viewport meta tag

---

## 📞 Testing Support

Questions about testing?
- Review documentation: README.md
- Check deployment guide: DEPLOYMENT.md
- Contact: +1 (281) 505-0527 (WhatsApp)

---

**Happy Testing! 🎉**

Remember: Test early, test often, test on real devices!
