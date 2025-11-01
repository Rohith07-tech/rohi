# Deployment Guide

This guide will help you deploy the Restaurant Billing System to various hosting platforms.

## Quick Deploy Options

### GitHub Pages (Free & Easy)

1. **Create GitHub Repository**
   - Go to [GitHub](https://github.com)
   - Create a new repository (public or private)
   - Name it: `restaurant-billing` (or any name)

2. **Upload Files**
   - Option A: Use GitHub Web Interface
     - Click "uploading an existing file"
     - Drag and drop all files: `index.html`, `styles.css`, `script.js`, `README.md`
   
   - Option B: Use Git Command Line
     ```bash
     git init
     git add .
     git commit -m "Initial commit"
     git branch -M main
     git remote add origin https://github.com/yourusername/restaurant-billing.git
     git push -u origin main
     ```

3. **Enable GitHub Pages**
   - Go to repository Settings
   - Scroll to "Pages" section
   - Under "Source", select `main` branch
   - Click "Save"
   - Your site will be live at: `https://yourusername.github.io/restaurant-billing`

### Netlify (Free & Fast)

1. **Sign Up**
   - Go to [Netlify](https://netlify.com)
   - Sign up with GitHub, GitLab, or email

2. **Deploy**
   - Drag and drop your folder, OR
   - Connect your Git repository

3. **Done!**
   - Your site will get a random URL like `https://random-name-123.netlify.app`
   - You can customize the domain in Settings

### Vercel (Free)

1. **Sign Up**
   - Go to [Vercel](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**
   - Click "New Project"
   - Import your Git repository or upload folder

3. **Deploy**
   - Click "Deploy"
   - Your site will be live instantly!

## Important Notes

### File Structure
Make sure your files are in the root directory:
```
your-repo/
├── index.html
├── styles.css
├── script.js
├── README.md
└── .gitignore
```

### HTTPS
All hosting platforms use HTTPS by default. This is required for:
- LocalStorage to work properly
- External CDN resources (QR Code library)
- Secure payment features

### Custom Domain (Optional)
All platforms support custom domains:
- **GitHub Pages**: Settings > Pages > Custom domain
- **Netlify**: Domain settings > Add custom domain
- **Vercel**: Project Settings > Domains

## Troubleshooting

### Images Not Loading
- Unsplash images use CDN and should work from any location
- If issues occur, replace with your own hosted images

### QR Code Not Working
- Check browser console for errors
- Ensure CDN is accessible (jsdelivr.net)
- Fallback UI will show if library fails to load

### Data Not Persisting
- Data is stored in browser localStorage
- Different browsers/devices = different data
- Clear browser cache = data lost
- For multi-device access, integrate a backend

## Post-Deployment Checklist

- [ ] Test all features on the live site
- [ ] Test on mobile device
- [ ] Test payment flows
- [ ] Test menu management
- [ ] Test sales reports
- [ ] Share the link with your team

## Need Help?

- Check browser console for errors
- Verify all files are uploaded
- Ensure HTTPS is enabled
- Check network connectivity

---

**Happy Hosting! 🚀**

