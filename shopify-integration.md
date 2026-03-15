# Shopify Liquid Theme Integration Guide

## Step-by-Step Integration Process

### 1. Build Your React App

Run the build command to generate production files:

```bash
npm run build
```

This will create a `dist` folder with:
- `revoral-quiz.js` - Your main JavaScript file
- `revoral-quiz.css` - Your main CSS file
- `assets/` folder - Any images or other assets

### 2. Access Your Shopify Theme Files

1. Log into your Shopify Admin: `https://your-store.myshopify.com/admin`
2. Go to: **Online Store → Themes**
3. Click **Actions → Edit code** on your active theme

### 3. Upload Built Files to Shopify

#### Upload JavaScript File:
1. In the theme editor, go to the **Assets** folder (left sidebar)
2. Click **Add a new asset → Upload file**
3. Upload `dist/revoral-quiz.js`

#### Upload CSS File:
1. Same process: **Assets → Add a new asset → Upload file**
2. Upload `dist/revoral-quiz.css`

#### Upload Other Assets (if any):
1. Upload any images or fonts from `dist/assets/` folder to Shopify Assets

### 4. Create a Liquid Page Template

1. In theme editor, go to **Templates** folder
2. Click **Add a new template → page**
3. Name it: `page.quiz.liquid`
4. Add this code:

```liquid
{% comment %} 
  Template: page.quiz.liquid
  For Revoral Quit Test Quiz
{% endcomment %}

<div class="page-width">
  <div class="revoral-quiz-container">
    <!-- React app will mount here -->
    <div id="root"></div>
  </div>
</div>

{% comment %} Load Revoral Quiz CSS {% endcomment %}
{{ 'revoral-quiz.css' | asset_url | stylesheet_tag }}

{% comment %} Load Revoral Quiz JavaScript {% endcomment %}
<script type="module" src="{{ 'revoral-quiz.js' | asset_url }}"></script>

{% comment %} Optional: Hide Shopify header/footer for full-screen quiz {% endcomment %}
<style>
  .revoral-quiz-container {
    width: 100%;
    min-height: 100vh;
  }
  
  /* Optional: Hide header/footer on this page */
  .page-quiz #shopify-section-header,
  .page-quiz #shopify-section-footer {
    display: none;
  }
</style>
```

5. Click **Save**

### 5. Create a Page Using This Template

1. Go to: **Online Store → Pages**
2. Click **Add page**
3. Set:
   - Title: "Take the Quit Test"
   - Content: (Optional intro text or leave blank)
   - Template: Select **page.quiz** from dropdown
4. Click **Save**
5. Note the page URL (e.g., `/pages/take-the-quit-test`)

### 6. Update Your React App's Base URL (if needed)

If your Shopify store uses a subdirectory or custom domain, update the router:

In `src/main.jsx`, ensure BrowserRouter is set correctly:

```javascript
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename="/pages/take-the-quit-test">
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
```

### 7. Link to Shopify Products

Update `src/screens/DashboardScreenNew.jsx` to link to your actual Shopify products:

```javascript
const handleBuyNow = () => {
  // Redirect to Shopify cart with product
  const variantId = 'YOUR_PRODUCT_VARIANT_ID' // Get from Shopify product page
  window.location.href = `/cart/add?id=${variantId}&return_to=/cart`
}

// Or add multiple products
const handleBuyBundle = () => {
  const items = [
    { id: 'VARIANT_ID_1', quantity: 1 },
    { id: 'VARIANT_ID_2', quantity: 1 },
    { id: 'VARIANT_ID_3', quantity: 1 }
  ]
  
  fetch('/cart/add.js', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items })
  })
  .then(() => window.location.href = '/cart')
}
```

### 8. Add Navigation Link (Optional)

Add a link to your quiz in the main menu:

1. Go to: **Online Store → Navigation**
2. Click on your main menu
3. Add menu item:
   - Name: "Quit Test"
   - Link: Select the page you created
4. Save

### 9. Test Your Integration

1. Visit: `https://your-store.myshopify.com/pages/take-the-quit-test`
2. Test the complete flow:
   - Welcome → Name → Phone → Age → Gender
   - Quiz questions (all sections)
   - Dashboard with results
   - "Buy Now" redirects to cart

### 10. Troubleshooting Common Issues

#### Issue: Blank Page or Console Errors
**Solution:**
- Check browser console for errors
- Verify all asset files uploaded correctly
- Check file names match exactly in liquid template

#### Issue: Styling Conflicts with Theme
**Solution:**
- Add CSS reset or scope styles:
```css
.revoral-quiz-container {
  all: initial;
  * {
    all: unset;
  }
}
```

#### Issue: Navigation Doesn't Work
**Solution:**
- Make sure you're using `HashRouter` instead of `BrowserRouter`
- Or configure your liquid template to handle all routes

#### Issue: Assets Not Loading
**Solution:**
- Clear Shopify cache
- Use absolute paths: `{{ 'revoral-quiz.js' | asset_url }}`
- Check asset file names in Shopify match exactly

### 11. Storing Customer Quiz Results (Advanced)

To save quiz results to customer accounts:

1. Create a Shopify App in Partner Dashboard
2. Use Storefront API or Admin API
3. Store results in Customer Metafields
4. Requires backend API endpoint

Basic example using fetch:

```javascript
// After quiz completion
const saveQuizResults = async (results) => {
  await fetch('/apps/quiz-results', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customer_id: window.Shopify.customer?.id,
      quiz_data: results
    })
  })
}
```

### 12. Performance Optimization

#### Code Splitting:
Already configured in vite.config.js

#### Lazy Loading:
Update your routes to lazy load:

```javascript
import { lazy, Suspense } from 'react'

const QuizFlow = lazy(() => import('./screens/QuizFlow'))
const Dashboard = lazy(() => import('./screens/DashboardScreenNew'))

// Wrap with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <Route path="/quiz" element={<QuizFlow />} />
</Suspense>
```

### 13. Analytics Integration

Add Google Analytics or Shopify Analytics:

```javascript
// In App.jsx or main.jsx
useEffect(() => {
  if (window.ga) {
    window.ga('send', 'pageview', window.location.pathname)
  }
}, [location])
```

## Quick Checklist

- [ ] Build app: `npm run build`
- [ ] Upload `revoral-quiz.js` to Shopify Assets
- [ ] Upload `revoral-quiz.css` to Shopify Assets
- [ ] Create `page.quiz.liquid` template
- [ ] Create new page with quiz template
- [ ] Update product links in Dashboard
- [ ] Test complete quiz flow
- [ ] Add navigation link
- [ ] Test on mobile devices
- [ ] Clear browser cache and test

## Need Help?

- **Build errors?** Check console output when running `npm run build`
- **Shopify errors?** Check theme editor console
- **Routing issues?** Consider using HashRouter
- **Styling conflicts?** Add CSS scope or namespace

## Next Steps

After basic integration:
1. Set up customer account integration
2. Add email notifications
3. Implement retake functionality
4. Add analytics tracking
5. Create abandoned quiz recovery
