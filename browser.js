// Daily Fortune Cookie Generator - Browser Version
// This program generates random fortune cookie messages with fortunes, wisdom, and lucky numbers

// Message component arrays
const fortunes = [
  "A thrilling time is in your immediate future.",
  "You will soon receive unexpected good news.",
  "An exciting opportunity will present itself this week.",
  "Your creative talents will be recognized soon.",
  "A pleasant surprise is waiting for you.",
  "Success will find you when you least expect it.",
  "Your hard work will pay off in unexpected ways.",
  "Adventure awaits around the next corner.",
  "Someone you meet today will change your perspective.",
  "A long-awaited dream will soon become reality."
];

const wisdoms = [
  "The best time to plant a tree was 20 years ago. The second best time is now.",
  "A journey of a thousand miles begins with a single step.",
  "He who asks a question is a fool for five minutes; he who does not ask remains a fool forever.",
  "The only way to do great work is to love what you do.",
  "In the middle of difficulty lies opportunity.",
  "Patience is not the ability to wait, but the ability to keep a good attitude while waiting.",
  "Your limitation is only your imagination.",
  "Sometimes later becomes never. Do it now.",
  "Great things never come from comfort zones.",
  "The secret of getting ahead is getting started."
];

const luckyActions = [
  "Today is a good day to try something new.",
  "Share your knowledge with others today.",
  "Take a moment to appreciate the small things.",
  "Reach out to an old friend.",
  "Trust your instincts today.",
  "Be open to unexpected opportunities.",
  "Practice gratitude for what you have.",
  "Take a chance on something you've been considering.",
  "Listen more than you speak today.",
  "Do something kind for a stranger."
];

// Function to generate a random index for an array
const getRandomIndex = (array) => {
  return Math.floor(Math.random() * array.length);
};

// Function to generate lucky numbers
const generateLuckyNumbers = () => {
  const numbers = [];
  for (let i = 0; i < 6; i++) {
    numbers.push(Math.floor(Math.random() * 99) + 1);
  }
  return numbers.join(', ');
};

// Function to generate the complete fortune cookie message
const generateFortuneCookie = () => {
  // Select random components
  const fortune = fortunes[getRandomIndex(fortunes)];
  const wisdom = wisdoms[getRandomIndex(wisdoms)];
  const action = luckyActions[getRandomIndex(luckyActions)];
  const luckyNumbers = generateLuckyNumbers();
  
  return {
    fortune,
    wisdom,
    action,
    luckyNumbers
  };
};

// Function to display the fortune
const displayFortune = () => {
  const fortuneData = generateFortuneCookie();
  
  document.getElementById('fortune').textContent = fortuneData.fortune;
  document.getElementById('wisdom').textContent = fortuneData.wisdom;
  document.getElementById('action').textContent = fortuneData.action;
  document.getElementById('luckyNumbers').textContent = fortuneData.luckyNumbers;
  
  // Hide cookie, show fortune
  document.getElementById('fortuneCookie').style.display = 'none';
  document.getElementById('fortuneDisplay').style.display = 'block';
};

// Function to reset and show cookie again
const resetFortune = () => {
  document.getElementById('fortuneDisplay').style.display = 'none';
  document.getElementById('fortuneCookie').style.display = 'flex';
};

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('fortuneCookie').addEventListener('click', displayFortune);
  document.getElementById('newFortune').addEventListener('click', () => {
    resetFortune();
    // Small delay before allowing next click for better UX
    setTimeout(displayFortune, 300);
  });
});
