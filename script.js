// Page switching
const pages = [
  document.getElementById("page1"),
  document.getElementById("page2"),
  document.getElementById("page3"),
  document.getElementById("page4"),
];

function showPage(n){
  pages.forEach(p => p.classList.remove("active"));
  pages[n-1].classList.add("active");
}

// EGG LOGIC (page 1)
let taps = 0;
const eggWrap    = document.getElementById("eggWrap");
const eggCracks  = document.getElementById("eggCracks");
const shellLeft  = document.getElementById("shellLeft");
const shellRight = document.getElementById("shellRight");
const eggWhole   = document.getElementById("eggWhole");
const passwordCard = document.getElementById("passwordCard");
const password   = document.getElementById("password");
const unlockBtn  = document.getElementById("unlockBtn");
const err        = document.getElementById("err");

eggWrap.addEventListener("click", () => {
  taps++;
  eggWrap.style.transform = "scale(1.03)";
  setTimeout(()=>eggWrap.style.transform="scale(1)",150);

  if(taps === 2){
    eggCracks.classList.remove("hidden");
  }
  if(taps === 5){
    eggWhole.classList.add("hidden");
    eggCracks.classList.add("hidden");
    shellLeft.classList.remove("hidden");
    shellRight.classList.remove("hidden");
    passwordCard.classList.remove("hidden");
    passwordCard.classList.add("show");
  }
});

// check password
unlockBtn.addEventListener("click", () => {
  if(password.value.trim() === "08-08-2025"){
    err.textContent = "";
    showPage(2);
    startGiftAnimation();
  } else {
    err.textContent = "Wrong date 😈";
    passwordCard.style.animation = "shake .3s";
    setTimeout(()=>passwordCard.style.animation="",300);
  }
});

// PAGE 2 – gift box animation
function startGiftAnimation(){
  const giftLid = document.getElementById("giftLid");
  const giftNote = document.getElementById("giftNote");
  if(!giftLid || !giftNote) return;

  setTimeout(() => {
    giftLid.style.transformOrigin = "100px 80px";
    giftLid.style.transition = "transform 0.8s ease";
    giftLid.style.transform = "translateY(-28px) rotate(-18deg)";
  }, 600);

  setTimeout(() => {
    giftNote.classList.remove("hidden");
    giftNote.style.opacity = 0;
    giftNote.style.transform = "translateY(20px)";
    giftNote.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    requestAnimationFrame(() => {
      giftNote.style.opacity = 1;
      giftNote.style.transform = "translateY(0)";
    });
  }, 1100);
}

// if page2 somehow starts active
if(pages[1].classList.contains("active")){
  startGiftAnimation();
}

// PAGE 2 → PAGE 3
document.getElementById("toLove").addEventListener("click", () => {
  showPage(3);
});

// PAGE 3 – slider (uses pic1.jpg … pic10.jpg)
const imgs = [
  "pic1.jpg","pic2.jpg","pic3.jpg","pic4.jpg","pic5.jpg",
  "pic6.jpg","pic7.jpg","pic8.jpg","pic9.jpg","pic10.jpg"
];
let currentIndex = 0;
const imgEl   = document.getElementById("img");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function updateImage(){
  imgEl.src = imgs[currentIndex];
}

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + imgs.length) % imgs.length;
  updateImage();
});
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % imgs.length;
  updateImage();
});

// touch swipe for phones
let startX = 0;
let endX   = 0;
const slider = document.getElementById("slider");

slider.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});
slider.addEventListener("touchend", e => {
  endX = e.changedTouches[0].clientX;
  const diff = endX - startX;
  if(Math.abs(diff) > 50){
    if(diff < 0){
      currentIndex = (currentIndex + 1) % imgs.length;
    } else {
      currentIndex = (currentIndex - 1 + imgs.length) % imgs.length;
    }
    updateImage();
  }
});

// SMS text
const smsText = document.getElementById("smsText");
smsText.innerHTML = `
when i first saw you i feel like my heart beats fast and feel that day may be i am worthy of love.
i still remebr that day when i saw you it was just few seconnds but magical.
when i 1st texted you about me having crush on you that day i felt shyy which is very rare for me.
after you asked me to meet you on coffee i was blushed shy excited nourvous everything then i saw you walk towards me wearing that damn red shirt i felt like my world got stop for a miment.
then we started talking about everythin and i fell day by day for you autonmatic i wantto change my self to a better virson for you to love me back.
<br><br>
And somehow… loving you made me softer and braver at the same time.
You are the quiet storm I want to get lost in. 🖤
`;

// floating background hearts on page 3
const heartField = document.getElementById("heartField");
for(let i=0;i<15;i++){
  const h = document.createElement("div");
  h.className = "heart-float";
  h.textContent = "♥";
  h.style.left = Math.random()*100 + "vw";
  h.style.animationDelay = (Math.random()*8) + "s";
  heartField.appendChild(h);
}

// music cycle
const heartBtn = document.getElementById("heartBtn");
const a1 = document.getElementById("a1");
const a2 = document.getElementById("a2");
const a3 = document.getElementById("a3");
const tracks = [a1, a2, a3];
let songIdx = 0;

heartBtn.addEventListener("click", () => {
  tracks.forEach(t => { t.pause(); t.currentTime = 0; });
  const track = tracks[songIdx % tracks.length];
  track.play();
  songIdx++;
});

// PAGE 3 → PAGE 4
document.getElementById("toVal").addEventListener("click", () => {
  showPage(4);
});

// PAGE 4 – Valentine logic
const yesBtn   = document.getElementById("yesBtn");
const noBtn    = document.getElementById("noBtn");
const meme     = document.getElementById("meme");
const finalMsg = document.getElementById("finalMsg");

yesBtn.addEventListener("click", () => {
  finalMsg.textContent = "I knew you’d say yes 😌💖 You’re my favorite person. Happy Valentine’s Day ❤️";

  const happy = ["happy1.jpg","happy2.jpg"];
  meme.src = happy[Math.floor(Math.random()*happy.length)];
  meme.classList.remove("hidden");

  if(a1.paused && a2.paused && a3.paused){
    a1.play();
  }

  for(let i=0;i<30;i++){
    createHeartConfetti();
  }
});

// NO runs away
noBtn.addEventListener("mouseover", () => {
  const x = Math.random()*160 - 80;
  const y = Math.random()*120 - 60;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

// NO clicked → sad meme
noBtn.addEventListener("click", () => {
  const sad = ["sad1.jpg","sad2.jpg"];
  meme.src = sad[Math.floor(Math.random()*sad.length)];
  meme.classList.remove("hidden");
  finalMsg.textContent = "Nice try running away from feelings, mister. I’m still choosing you. 🥺❤️";
});

// simple confetti hearts
function createHeartConfetti(){
  const heart = document.createElement("div");
  heart.className = "confetti-heart";
  heart.textContent = "❤";
  heart.style.left = Math.random()*100 + "vw";
  heart.style.top  = "-5vh";
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(), 2600);
}
