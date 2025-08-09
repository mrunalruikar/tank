# 🎯 Tank Battle - Complete How to Play Guide

<div align="center">

**Master the art of tank warfare with this comprehensive gameplay manual**

[🎮 Back to Main README](README.md) • [⚡ Quick Start](#-getting-started) • [🏆 Advanced Strategies](#-advanced-strategies)

</div>

---

## ⚡ Getting Started

### 🎮 Your First Battle

1. **Launch the Game**
   - Open `index.html` in your browser
   - You'll see your **blue tank** in the center of a brick maze
   - **3 enemy tanks** will spawn around you

2. **Basic Controls** 
   - **Arrow Keys** ⬆️⬇️⬅️➡️ = Move your tank
   - **Spacebar** = Shoot bullets (hold for rapid fire)
   - Click the game area if controls aren't working

3. **Your Mission**
   - **Destroy all 3 enemy tanks** to win
   - **Survive** with your 3 lives
   - **Collect** green health crosses to heal

---

## 🚗 Know Your Tanks

### 🔵 Your Tank (Player)
- **Color**: Bright blue with darker blue cannon
- **Health**: 100 HP (shown in top-left health bar)
- **Lives**: 3 (displayed in UI)
- **Speed**: Fast movement
- **Firing**: Rapid bullets (yellow projectiles)
- **Special**: Respawns at center when destroyed

### 🔴 Enemy Tanks

#### Basic Tank (Red)
- **Appearance**: Crimson red body
- **Health**: 80 HP
- **Speed**: Moderate
- **Behavior**: Balanced combat style
- **Strategy**: Good all-around enemy, predictable patterns

#### Heavy Tank (Brown)
- **Appearance**: Dark brown, larger than others
- **Health**: 150 HP (toughest!)
- **Speed**: Slow but steady
- **Behavior**: Tanks damage, persistent attacker
- **Strategy**: Hard to kill but easy to outmaneuver

#### Speed Tank (Green)  
- **Appearance**: Bright green, smaller size
- **Health**: 60 HP (weakest)
- **Speed**: Very fast
- **Behavior**: Hit-and-run tactics
- **Strategy**: Quick to kill but hard to hit

---

## 🎯 Combat Mechanics

### 💥 Shooting System

**Your Bullets (Yellow)**:
- **Damage**: 30 HP per hit
- **Speed**: Fast projectiles
- **Rate of Fire**: Rapid (150ms cooldown)
- **Range**: Unlimited until hitting something

**Enemy Bullets (Orange-Red)**:
- **Damage**: 25 HP per hit  
- **Speed**: Slower than yours
- **Rate of Fire**: Slow (2500ms cooldown)
- **AI**: Enemies aim where you are, not where you're going

### 🧱 Destructible Environment

**Brick Walls**:
- **Health**: 50 HP each
- **Bullet Damage**: 15 HP per hit (3-4 hits to destroy)
- **Visual Feedback**: 
  - Healthy: Dark brown
  - Damaged: Light brown with cracks
  - Nearly destroyed: Sandy brown with heavy cracks
- **Strategy**: Create pathways or remove enemy cover

### ❤️ Health System

**Player Health**:
- Starts at 100 HP, maximum 100 HP
- Health bar in top-left shows current health
- When health reaches 0: Lose 1 life, respawn with full health
- Lose all 3 lives = Game Over

**Health Boosters** (Green Crosses):
- **Healing**: +25 HP per pickup
- **Animation**: Spinning for easy visibility  
- **Spawn**: 10 randomly placed at game start
- **Limit**: Cannot exceed 100 HP maximum

---

## 🎮 Gameplay Flow

### 🚀 Game Start
1. **Spawn**: You appear in center as blue tank
2. **Enemies**: 3 random enemy tanks spawn around edges
3. **Environment**: Brick maze generates (70% wall density)
4. **Objectives**: UI shows 0/3 kills, 3 lives, 100% health

### ⚔️ Combat Phase
1. **Enemy Detection**: Enemies spot you and begin pursuit
2. **Chase Mechanics**: Enemies move toward your position
3. **Combat Range**: Enemies shoot when within 200 pixels
4. **Destruction**: Destroyed enemies disappear permanently
5. **Progression**: Kill counter updates (shown as X/3)

### 🏆 Victory Conditions
**Win**: Destroy all 3 enemy tanks
- Green "Victory!" message appears
- "Congratulations! You destroyed all enemy tanks!"
- **Play Again** button to restart

**Lose**: All 3 lives depleted
- Red "Game Over" message appears  
- "You ran out of lives. Better luck next time!"
- **Play Again** button to restart

---

## 🧠 Enemy AI Behavior

### 🎯 Targeting System
- Enemies always know your exact position
- They calculate direct path to your location
- **No wall pathfinding** - enemies can get stuck behind walls

### 🏃 Movement Patterns  
- **Chase Mode**: Move directly toward player
- **Minimum Distance**: Stay at least 2 tank-lengths away (prevents clustering)
- **Wall Collision**: Stop when hitting walls, try different direction

### 🔫 Shooting Logic
- **Range Check**: Only shoot when player within 200 pixels
- **Aim Calculation**: Point cannon toward player's current position
- **Firing Rate**: Much slower than player (2.5 second cooldown)
- **No Prediction**: Don't lead shots or predict player movement

---

## 🏆 Advanced Strategies

### 🛡️ Defensive Tactics

#### **Wall Dancing**
- Use walls as cover between you and enemies
- Peak out to shoot, retreat to avoid return fire
- **Pro Tip**: Destroy small wall sections to create "murder holes"

#### **Kiting** 
- Keep moving to avoid enemy bullets
- Use your superior speed to maintain distance
- Circle around slow Heavy Tanks while shooting

#### **Safe Zones**
- Corner enemies in dead ends
- Use your rapid fire rate advantage
- Back up while shooting to maintain safe distance

### ⚡ Offensive Strategies

#### **Priority Targeting**
1. **Heavy Tanks First**: Eliminate high-HP threats early
2. **Speed Tanks Second**: Hard to hit when you're weakened  
3. **Basic Tanks Last**: Predictable and manageable

#### **Crowd Control**
- Separate enemies by using walls and corridors
- **Never fight all 3 at once** - you'll be overwhelmed
- Retreat to split up pursuing enemies

#### **Resource Management**
- Collect health boosters **before** engaging tough enemies
- Don't waste health items when already at full health
- Plan your route to grab health during retreats

### 🧩 Environmental Exploitation

#### **Wall Destruction**
- **Strategic Demolition**: Create escape routes through walls
- **Offensive Clearing**: Remove enemy cover positions  
- **Trap Creation**: Destroy walls to funnel enemies into chokepoints

#### **Map Knowledge**
- Learn the procedurally generated layout quickly
- Identify key chokepoints and open areas
- Remember health booster locations for emergency retreats

---

## 💡 Pro Tips & Tricks

### 🎯 Combat Mastery

**Shooting Techniques**:
- **Hold Spacebar**: Continuous rapid fire (don't tap)
- **Lead Your Shots**: Account for enemy movement
- **Burst Fire**: Brief pauses help with accuracy

**Movement Skills**:
- **Diagonal Movement**: Move diagonally to cover more ground
- **Stop-and-Shoot**: Brief pauses improve shooting accuracy  
- **Zigzag Pattern**: Makes you harder to hit

### ⚡ Advanced Maneuvers

**The Tank Drift**:
- Change direction quickly while shooting
- Confuses enemy targeting systems
- Effective against all enemy types

**Wall Peek Strategy**:
1. Position behind wall corner
2. Move out just enough to shoot
3. Retreat immediately after firing
4. Repeat until enemy is destroyed

**Health Conservation**:
- **Retreat Early**: Don't fight at low health
- **Health Before Fights**: Always engage at full HP when possible
- **Emergency Escapes**: Know where health boosters are located

---

## 🎮 Controls Reference

### ⌨️ Keyboard Controls

| Key | Action | Notes |
|-----|---------|-------|
| **↑** | Move Up | Tank turns to face up |
| **↓** | Move Down | Tank turns to face down |
| **←** | Move Left | Tank turns to face left |  
| **→** | Move Right | Tank turns to face right |
| **Space** | Shoot | Hold for continuous fire |
| **F5** | Restart | Refresh page to restart game |

### 📱 Mobile Notes
- Game works on mobile browsers
- Touch controls not implemented (keyboard only)
- Best experience on devices with external keyboards
- Landscape mode recommended for better visibility

---

## 🐛 Common Mistakes & How to Fix Them

### ❌ Rookie Mistakes

**Standing Still**:
- **Problem**: Easy target for enemies
- **Solution**: Always keep moving, even while shooting

**Fighting All Enemies at Once**:
- **Problem**: Overwhelmed by crossfire  
- **Solution**: Use walls to separate and fight 1v1

**Ignoring Health Boosters**:
- **Problem**: Running out of health unnecessarily
- **Solution**: Collect health items proactively

**Poor Wall Usage**:
- **Problem**: Fighting in open areas
- **Solution**: Use walls for cover and tactical positioning

### ✅ Advanced Fixes

**Getting Cornered**:
- **Prevention**: Always have an escape route planned
- **Recovery**: Shoot through walls to create exits

**Running Out of Lives Quickly**:
- **Analysis**: Probably being too aggressive
- **Strategy**: Play more defensively, use hit-and-run tactics

**Can't Kill Heavy Tanks**:
- **Issue**: Not enough sustained damage
- **Solution**: Kite them while shooting, don't trade damage

---

## 📊 Scoring & Statistics  

### 📈 Game Stats (Displayed in UI)

**Top Left Panel**:
- **Health Bar**: Visual representation of current HP
- **Lives Counter**: Shows remaining lives (starts at 3)

**Top Right Panel**:
- **Kills Counter**: Shows progress (X/3 enemies destroyed)  
- **Health Boosters**: Number of health items collected

**Performance Tracking**:
- Game doesn't save statistics between sessions
- Each playthrough is independent
- Focus on improving survival time and win consistency

---

## 🎯 Difficulty Levels & Challenges

### 🌟 Self-Imposed Challenges

**Pacifist Challenge**:
- Win using only wall destruction (nearly impossible!)

**No Health Challenge**:  
- Complete game without collecting any health boosters

**Speed Run**:
- Destroy all enemies as quickly as possible

**Minimalist**:
- Win while destroying as few walls as possible

### ⚙️ Custom Difficulty

Edit `game.js` to modify difficulty:

```javascript
// Nightmare Mode
CONFIG.ENEMY_SPEED = 1.5;      // Much faster enemies
CONFIG.PLAYER_HEALTH = 50;     // Half health
CONFIG.ENEMY_BULLET_SPEED = 4; // Faster enemy bullets

// Easy Mode  
CONFIG.PLAYER_HEALTH = 200;    // Double health
CONFIG.ENEMY_SPEED = 0.25;     // Slower enemies
CONFIG.BULLET_SPEED = 8;       // Much faster bullets
```

---

## 🔧 Troubleshooting Gameplay

### 🎮 Control Issues

**Controls Not Responding**:
1. Click anywhere inside the game area
2. Check if another program is using arrow keys
3. Try refreshing the page (F5)
4. Ensure JavaScript is enabled

**Laggy Movement**:
1. Close other browser tabs
2. Disable browser extensions temporarily  
3. Try a different browser (Chrome recommended)
4. Check if other programs are using CPU

### 🖥️ Display Problems

**Game Too Small/Large**:
- Game canvas is fixed at 800x600
- Use browser zoom (Ctrl + Plus/Minus)
- Mobile: Try landscape orientation

**Missing UI Elements**:
- Refresh the page completely
- Check browser compatibility
- Ensure CSS file is loading properly

---

## 🎪 Fun Facts & Easter Eggs

### 🎮 Game Trivia
- **Total Code Lines**: Over 500 lines of JavaScript
- **Tank Types**: 4 total (1 player + 3 enemy variants)
- **Wall Health**: Exactly 50 HP (3-4 bullets to destroy)
- **Map Generation**: 70% wall density with procedural placement

### 🏗️ Technical Details
- **Frame Rate**: Locked at 60 FPS
- **Collision Detection**: Uses AABB (Axis-Aligned Bounding Box)
- **AI Update Frequency**: Every frame (60 times per second)
- **Canvas Resolution**: 800x600 pixels

---

<div align="center">

## 🏆 Ready to Dominate the Battlefield?

**Practice these strategies and become a tank commander!**

[🎮 Back to Game](README.md) • [⬇️ Download](README.md#-quick-start) • [🐛 Report Issues](README.md#-support--troubleshooting)

---

*Good luck, Commander! May your aim be true and your walls be strong! 🚗💥*

</div>