# 🐼 20 Questions with Jive
 
Think of something, anything, and Jive the panda will try to guess it in 20 questions or less.
 
Jive asks yes/no questions, makes some very confident (and sometimes very wrong) guesses, does a little happy dance when it wins, and **learns from every game**. If you stump it, you teach it, and it'll be ready for you next time.
<img width="1568" height="1146" alt="image" src="https://github.com/user-attachments/assets/ff7c2f8d-f998-4006-9a28-cd2e0fa620b9" />

How to play
Open 20-questions.html in your browser. No installs and no server, it just works.
Think of an animal, food, thing or place. Keep it secret!
Hit start and answer Jive's questions: Yes, Probably, Don't know, Probably not or No.
When Jive thinks it knows, it'll guess. Tell it if it's right.
If Jive gets stumped, type in what you were thinking of and it'll remember.

There's a scoreboard for Jive vs You. It resets when you refresh, so no grudges are held

## What's in the box
 
| File | What it does |
|---|---|
| `20-questions.html` | The page: Jive, the speech bubble, buttons and scoreboard |
| `style.css` | How it looks. **All colours and fonts are at the top**, so you can re-theme it in seconds |
| `script.js` | Jive's brain: scoring, picking questions, guessing, learning and personality |
| `data.js` | What Jive knows: the questions and things. **Made by the Excel sheet, don't edit by hand** |
| `jive-brain.xlsx` | The master list of questions and things (Y / N / ? for each) |
 
---
 
## Adding things and questions
 
Jive learns by playing, so you don't *have* to touch the data. If you want to add a big batch at once, though:
 
1. Open `jive-brain.xlsx`.
2. **New thing:** add a row on the **Things** sheet and fill it with `Y`, `N` or `?` (it depends / not sure).
3. **New question:** add a row at the **bottom** of the **Questions** sheet. A new column turns up on Things automatically.
4. Go to the **Export** sheet, copy column A, and paste it over everything in `data.js`.
5. Refresh the game, open the console (F12) and run:
 
```js
checkData()
```
 
It lists any look-alikes, meaning things that are too similar for Jive to tell apart. Add a question that splits them and you're sorted.
 
**Want Jive to forget everything it learned?** Run this in the console:
 
```js
localStorage.removeItem('panda-learned')
```
 
---
 
## Make it yours
 
- **Colours:** change the variables at the top of `style.css`. Jive stays black and white because pandas have standards.
- **Jive's personality:** all of Jive's lines live in `JIVE_SAYS` in `script.js`. Add your own jokes. `{thing}` and `{n}` get swapped for the real answer or number.
- **Peek inside Jive's brain:** open the fold-out at the bottom of the game to see Jive's top 5 suspects as you play.
 
---

