# 🏴‍☠️ One Piece Image CAPTCHA System

A visually stunning web page with an anime-themed image CAPTCHA system built with HTML, CSS, and JavaScript.

## ✨ Features

### 🎨 **One Piece Theme**
- Vibrant pirate colors (ocean blues, crimson reds, treasure gold)
- Animated ocean waves and floating clouds
- Bouncing Jolly Roger skull animation
- Glassmorphism effects with premium design
- Responsive design for all devices

### 👩‍🔬 **Competition Host - Rena San**
- **Fixed sidebar** on the right side (always visible, no scrolling needed)
- Compact 240px width design
- Golden badge and glowing profile image (100px)
- Personalized welcome message
- Role display: Chief Scientist & Navigator
- Smooth slide-in animation from the right
- Auto-hides on tablets and mobile for better UX

### 📝 **Registration Form** (3 Questions)
1. **Pirate Name** - Text input for your pirate alias
2. **Devil Fruit Power** - Dropdown to select your power
3. **Bounty** - Number input for your wanted amount in Berries

### 🖼️ **Image CAPTCHA System**
- **9 images total**: 4 real anime images + 5 fake anime images
- Images randomly selected from `realanime.txt` and `fakeanime.txt`
- Interactive 3x3 grid with hover effects
- Click to select/deselect images
- Visual feedback with checkmarks on selected images
- Smart validation with helpful error messages
- **NEW: Luffy Kick Video!** 🥊 - When you fail, watch an epic Luffy kick edit video before trying again
  - Auto-plays on wrong answer
  - Skippable with button or Escape key
  - Returns to new captcha after video ends

## 🚀 How to Use

1. **Open the page**: Double-click `index.html` in your browser
2. **Fill the form**: Enter your pirate details
3. **Click "Set Sail!"**: This triggers the CAPTCHA
4. **Select real anime images**: Click on all images you think are real anime
5. **Click "Verify"**: Submit your selection
6. **Join the crew!**: If correct, you'll see a confetti celebration 🎉

## 📁 Files

- `index.html` - Main HTML structure
- `style.css` - Premium One Piece themed styling
- `script.js` - Interactive CAPTCHA logic
- `realanime.txt` - Real anime image URLs (6 images)
- `fakeanime.txt` - Fake anime image URLs (6 images)

## 🎯 CAPTCHA Details

### How it Works:
1. Loads 6 real anime images from `realanime.txt`
2. Loads 6 fake anime images from `fakeanime.txt`
3. Randomly selects 4 real + 5 fake images
4. Shuffles them into a 3x3 grid
5. User must identify all 4 real anime images
6. New random selection on each attempt

### Success Criteria:
- ✅ All 4 real anime images must be selected
- ✅ None of the 5 fake anime images should be selected
- ✅ Perfect match required to pass

### Error Messages:
- "You selected some fake anime images!" - If you clicked on fake ones
- "You missed some real anime images!" - If you didn't select all real ones
- "Please select at least one image!" - If nothing is selected

### Luffy Kick Video:
When you get the captcha wrong, you'll experience:
1. **Fullscreen Video**: The "luffy kick edit.mp4" plays in fullscreen
2. **Skip Option**: Click "Skip ⏭️" button in top-right or press Escape
3. **Auto-Continue**: Video automatically returns to captcha when finished
4. **New Challenge**: A fresh random captcha grid appears after the video

## 🎨 Design Highlights

- **Animated background**: Ocean waves, clouds, and skull watermark
- **Floating elements**: Anchors, flags, and pirate symbols
- **Premium buttons**: Gradient effects with hover animations
- **Modal CAPTCHA**: Glassmorphism dialog with smooth transitions
- **Selection feedback**: Red borders and checkmark overlays
- **Confetti celebration**: Animated emojis on success
- **Shake effect**: Modal shakes on wrong answer

## 🔧 Customization

### Add More Images:
Add new URLs to the text files in this format:
```
description: https://your-image-url.com/image.jpg
```

### Change Image Count:
Edit `script.js` line ~150:
```javascript
const selectedReal = getRandomItems(realAnimeImages, 4); // Change 4
const selectedFake = getRandomItems(fakeAnimeImages, 5); // Change 5
```

### Modify Colors:
Edit CSS variables in `style.css`:
```css
:root {
    --primary-red: #DC143C;
    --primary-orange: #FF6B35;
    --ocean-blue: #0077BE;
    /* ... more colors */
}
```

## 🌊 One Piece Easter Eggs

- Check the browser console for a pirate message! 🏴‍☠️
- The Jolly Roger bounces continuously
- Ocean waves animate at the bottom
- Floating pirate symbols throughout

## 📱 Responsive Design

- **Desktop**: Full 3x3 grid with all effects
- **Tablet** (< 768px): Optimized spacing
- **Mobile** (< 480px): Smaller borders, adjusted typography

## 🎉 Success Animation

When you pass the CAPTCHA:
- Confetti rain with pirate emojis
- Success card with crew welcome message
- Display of your submitted details
- Option to register another crew member

---

**Set sail and join the Straw Hat crew!** ⚓🏴‍☠️
