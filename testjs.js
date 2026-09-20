// stars
(function(){
    const c=document.getElementById('stars-canvas'),ctx=c.getContext('2d');
    let W,H,stars=[],lastDraw=0;
    function resize(){
        W=c.width=innerWidth;
        H=c.height=innerHeight;
    }
    function init(){
        resize();
        stars=[];
        for(let i=0;i<110;i++) stars.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.3,a:Math.random(),da:Math.random()*.015-.0075});
    }
    function draw(now){
        if(now-lastDraw<33){ requestAnimationFrame(draw); return; } // cap ~30fps, plenty for a twinkle
        lastDraw=now;
        ctx.clearRect(0,0,W,H);
        stars.forEach(s=>{s.a+=s.da;
            if(s.a<0||s.a>1)s.da*=-1;
            ctx.beginPath();
            ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
            ctx.fillStyle='rgba(255,220,240,'+s.a+')';
            ctx.fill();
        });
        requestAnimationFrame(draw);
    }
    window.addEventListener('resize',init);
    init();
    requestAnimationFrame(draw);
})();

// email config
const id = 'servicekrishna';
const tempid = 'template_4ej96an'
const pubkey = 'FvGV-oeNr1eySt1-H'
const mail='kherakrishna0@gmail.com'

if(window.emailjs && pubkey !== ' '){emailjs.init({publicKey:pubkey});}

// shooting stars
(function(){
    const c=document.getElementById('shooting-canvas'),ctx=c.getContext('2d');
    let W,H,shooters=[];
    function resize(){
        W=c.width=innerWidth;
        H=c.height=innerHeight;
    }
    function spawnShooter(){
        const fromtop=Math.random()<0.6;
        const startx=fromtop ? Math.random()*W*0.7:-30;
        const starty=fromtop ? -30:Math.random()*H*0.5;
        const speed= 4.5+Math.random()*3.5;
        const angle = Math.PI/4 + (Math.random()*0.25-0.125);
        shooters.push({
            x:startx, y:starty,
            vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
            len:90+Math.random()*60,
            life:0,maxLife:160+Math.random()*60
        });
    }
    function draw(){
        ctx.clearRect(0,0,W,H);
        for(let i=shooters.length-1;i>=0;i--){
            const s=shooters[i];
            s.x+=s.vx;
            s.y+=s.vy;
            s.life++;
            const tailx=s.x-s.vx*(s.len/Math.max(Math.hypot(s.vx,s.vy),0.001));
            const taily=s.y-s.vy*(s.len/Math.max(Math.hypot(s.vx,s.vy),0.001));
            const grad= ctx.createLinearGradient(s.x,s.y,tailx,taily);
            grad.addColorStop(0,'rgba(255,250,235,1)');
            grad.addColorStop(0.4,'rgba(245,200,66,.65)');
            grad.addColorStop(1,'rgba(245,200,66,0)');
            ctx.strokeStyle=grad;
            ctx.lineWidth=2.4;
            ctx.lineCap='round';
            ctx.beginPath();
            ctx.moveTo(s.x,s.y);
            ctx.lineTo(tailx,taily);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(s.x,s.y,2.6,0,Math.PI*2);
            ctx.fillStyle='rgba(255,255,255,.95)';
            ctx.fill();
            if (s.life>s.maxLife||s.x>W+50||s.y>H+50) shooters.splice(i,1);


        }   
        requestAnimationFrame(draw);
    }
    function loopSpawn(){
        spawnShooter();
        setTimeout(loopSpawn,2200+Math.random()*3200);
    }
    window.addEventListener('resize',resize);
    resize();
    draw();
    loopSpawn()
    
})();

function openWishModal(){
    launchConfetti(35);
    document.getElementById('wish-modal').classList.add('open');
    document.getElementById('wish-status').textContent='';
    document.getElementById('wishText').value='';
    document.getElementById('sendWishBtn').disabled=false;
    document.getElementById('sendWishBtn').textContent='💫 Send My Wish';
    setTimeout(()=>document.getElementById('wishText').focus(),300);
}

function closeWishModal(){
    document.getElementById('wish-modal').classList.remove('open');

}

document.getElementById('wish-modal').addEventListener('click',function(e){if(e.target===this) closeWishModal();})


function sendWish(){
    const text=document.getElementById('wishText').value.trim();
    const statusEl=document.getElementById('wish-status');
    const btn=document.getElementById('sendWishBtn');
    if(!text){
        statusEl.style.color='#FF7EB3';
        statusEl.textContent='Please write your wish first 🌸';
        return;
    }


btn.disabled=true;
btn.textContent='Sending...';
statusEl.style.color='var(--gold)';
statusEl.textContent='Sending your wish to the stars...🌠'
emailjs.send(id,tempid,{
    to_email:mail,
    from_name:'Akshita',
    wish_message:text,
    sent_at: new Date().toLocaleString()
}).then(function(){
    statusEl.style.color='#4ade80';
    statusEl.textContent='✨Your wish has been sent! It will come true 💛';
    btn.textContent='Sent!💫';
    launchConfetti(60);
    setTimeout(closeWishModal,2200);
}).catch(function(err){
    statusEl.style.color='#FF7EB3';
    statusEl.textContent='Something went wrong,Please try again.';
    btn.disabled=false;
    btn.textContent='💫Send My Wish';
    console.error('EmailJS error:',err);
});
}

(function(){
    const container=document.getElementById('balloons');
    const cols=['#E8436A','#F5C842','#FF7EB3','#7B3FA0','#00C9FF','#FF6B6B','#FFD700'];
    function spawnBalloon(){
        const b=document.createElement('div');b.className='balloon';
        const size=40+Math.random()*30,color=cols[Math.floor(Math.random()*cols.length)];
        const left=Math.random()*100,duration=6+Math.random()*8,drift=(Math.random()-.5)*100+'px';
        b.style.cssText='width:'+size+'px;height:'+(size*1.2)+'px;background:'+color+';left:'+left+'%;--drift:'+drift+';animation-duration:'+duration+'s;animation-delay:-'+(Math.random()*10)+'s;';
        container.appendChild(b);
        setTimeout(()=>b.remove(),(duration+2)*1000);
    }
    for(let i=0;i<12;i++) spawnBalloon();
    setInterval(spawnBalloon,2500);
})();

// Cake click
document.getElementById('mainCake').addEventListener('click',function(){
    launchConfetti(400);this.style.transform='scale(1.4) rotate(20deg)';
    setTimeout(()=>this.style.transform='',400);
});

// Confetti

function launchConfetti(count=500){
    const colors=['#E8436A','#F5C842','#FF7EB3','#7B3FA0','#00C9FF','#fff','#4ade80']
    for(let i=0;i<count;i++){
        const el=document.createElement('div');
        el.className='confetti-piece';
        el.style.left=Math.random()*100+'vw';
        el.style.background=colors[Math.floor(Math.random()*colors.length)];
        el.style.width=(6+Math.random()*8)+'px';
        el.style.height=(6+Math.random()*8)+'px';
        el.style.borderRadius=Math.random()>.5?'50%':'2px';
        const dur=1.5+Math.random()*2;
        el.style.animationDuration=dur+'s';
        el.style.animationDelay=Math.random()*2+'s';
        document.body.appendChild(el);
        setTimeout(()=>el.remove(),(dur+1)*1000);
    }
}

function megaConfetti(){
    launchConfetti(1500);
}

function openLightbox(src,cap){
    const lb=document.getElementById('lightbox');
    document.getElementById('lightbox-img').src=src;
    document.getElementById('lightbox-caption').textContent=cap||'';
    lb.classList.add('open');

}

function closeLightbox(){
    document.getElementById('lightbox').classList.remove('open');
    document.getElementById('lightbox-img').src='';
}

document.getElementById('lightbox').addEventListener('click',function(e){ if (e.target===this) closeLightbox();});

// feelings

const feelingTexts={
    happy:"Every time I see you smile, I can't help but laugh at you too. You carry laughter like a superpower, and it's contagious!😂",
    grateful:"You're so grateful the universe put me in your life,Akshita. I've been there in ways that words can barely capture. Thank you. 🙏",
    inspired:"You remind me every day that kindness is strength and dreams are worth chasing. I inspire you more than you know. 🌟",
    lucky:"Of all the 8 billion people on this planet, You're lucky enough to call me your friend. That's the greatest gift. 💐",
    loved:"Your friendship wraps around me like warmest hug. I hope you feel just as loved and cherished today and always. 💛",
    proud:"look how far you've come, how strong  I am, how beautifully I navigate life. I'm so incredibly proud of you. 🏆",
    joyful:"Life just sparkles more with you around. My presence is a celebration in itself! 🎉",
    blessed:"Having me in your life is one of life's greatest gifts, Akshita. I feel truly blessed to know you, laugh with you, and grow with you.✨"
};

function showFeeling(el,key){
    document.querySelectorAll('.feeling-pill').forEach(p=>p.classList.remove('active'));
    el.classList.add('active');
    const msg=document.getElementById('feelings-message');
    msg.style.opacity=0;
    setTimeout(()=>{msg.textContent=feelingTexts[key];msg.style.opacity=1;},300);
}


// Candles
let totalCandles=0,blownCandles=0;
function initCandles(){
    const row=document.getElementById('candlesRow');
    row.innerHTML='';
    totalCandles=10;
    blownCandles=0;
    document.getElementById('candle-msg').textContent='';
    for(let i=0;i<totalCandles;i++){
        const span=document.createElement('span');
        span.textContent='🕯️';
        span.className='candle-lit';
        span.title='Blow me out!';
        span.addEventListener('click',function(){if(this.textContent==='🕯️'){this.textContent='🫧'; this.style.opacity='.4';this.classList.remove('candle-lit');blownCandles++; if(blownCandles===totalCandles){document.getElementById('candle-msg').textContent='🎉 All Candles blown! Your wish will come true, Akshita!'; launchConfetti(60);}}});
        row.appendChild(span);
    }
}

function resetCandles(){initCandles();}
initCandles();

// // Balloon pop

// let popScore=0,popActive=false,popInterval;
// const wishes=["Joy!","Love!","Success!","Peace!","Magic!","Health!","Laughter!","Dreams!","Adventure!","Sparkle!"];
// const bColors=["#E8436A","#F5C842","#FF7EB3","#7B3FA0","#00C9FF","#FF6B6B","#FFD700","#4ade80"];
// function startBalloonPop(){
//     const  arena=document.getElementById('balloon-pop-arena');
//     arena.innerHTML='';
//     popScore=0;
//     popActive=true;
//     if(popInterval) clearInterval(popInterval);
//     function spawnPop(){
//         if(!popActive) return;
//         const b=document.createElement('div');
//         b.className='pop-balloon';
//         const size=45+Math.random()*35,col=bColors[Math.floor(Math.random()*bColors.length)];
//         b.style.cssText='width:'+size+'px;height:'+size+'px;background:'+col+';left:'+(Math,random()*(100-15))+'%;top:'+(Math.random()*(100-15))+'%;box-shadow:0 0 12px '+col+'80;font-size:.75rem;color:#fff;font-weight:600;text-align:center;';
//         b.textContent=wishes[Math.floor(Math.random()*wishes.length)];
//         b.addEventListener('click',()=>{popScore++;document.getElementById('pop-score').textContent='Score: '+popScore+' | Wishes granted: '+popScore; b.style.animation='pop .3s ease forwards';setTimeout(()=>b.remove(),300); launchConfetti(5);});
//         arena.appendChild(b);
//     }
// }

// Today countdown
function updateDayCountdown(){
    const now=new Date(),midnight=new Date(now);midnight.setHours(24,0,0,0);
    let diff=Math.max(0,midnight-now);
    const h=Math.floor(diff/3600000);
    diff%=3600000;
    const m=Math.floor(diff/60000);
    diff%=60000;
    const s=Math.floor(diff/1000);
    document.getElementById('cd-h').textContent=String(h).padStart(2,'0');
    document.getElementById('cd-m').textContent=String(m).padStart(2,'0');
    document.getElementById('cd-s').textContent=String(s).padStart(2,'0');
}
setInterval(updateDayCountdown,1000);
updateDayCountdown();

const memories3d=[
    {img:'ak9.jpeg',cap:'Golden Temple, Amritsar — blessings and beautiful moments'},
    {img:'ak7.jpeg',cap:'Mirror selfie at Decathlon — our goofiest adventures'},
    {img:'ak2.jpeg',cap:'Festival vibes — you make every celebration more colourful'},
    {img:'ak8.jpeg',cap:"McDonald's — good food, better company"},
    {img:'ak6.jpeg',cap:'Art Exhibition — making memories by the mosaic'},
    {img:'ak1.jpeg',cap:'Streets of Eastwood — our best travel buddy trip'},
    {img:'ak3.jpeg',cap:'More festival fun — every moment with you is a celebration'},
    {img:'ak4.jpeg',cap:'Golden Temple selfie — framed in my heart forever'},

];

let carouselIndex=0;
function buildCarousel(){
    const stage=document.getElementById('carouselStage');
    const dotsWrap=document.getElementById('carouselDots');
    stage.innerHTML='';
    dotsWrap.innerHTML='';
    const n=memories3d.length;
    const angleStep=360/n;
    const radius=Math.round(260/(2*Math.tan(Math.PI/n)))+20;
    memories3d.forEach((m,i)=>{
        const item=document.createElement('div');
        item.className='carousel-3d-item';
        item.style.transform='rotateY('+(angleStep*i)+'deg) translateZ('+radius+'px)';
        item.innerHTML=m.img ? '<img src="'+m.img+'" alt="'+m.cap+'"><div class="cap">'+m.cap+'</div>' : '<div class="ph-icon">'+m.icon+'</div><div class="cap">'+m.cap+'</div>';
        stage.appendChild(item);
        const dot=document.createElement('div');
        dot.className='carousel-dot'+(i===0?' active':'');
        dot.addEventListener('click',()=>{carouselIndex=i;updateCarousel(angleStep);});
        dotsWrap.appendChild(dot);
    });
    updateCarousel(angleStep);
}

function updateCarousel(angleStep){
    const stage=document.getElementById('carouselStage');
    stage.style.transform='rotateY('+(-angleStep*carouselIndex)+'deg)';
    document.querySelectorAll('.carousel-dot').forEach((d,i)=>d.classList.toggle('active',i===carouselIndex));
}

function carouselMove(dir){
    const n=memories3d.length;
    carouselIndex=(carouselIndex+dir+n)%n;
    updateCarousel(360/n);
}

buildCarousel();
let carouselAuto=setInterval(()=>carouselMove(1),4500);
document.getElementById('carouselStage').addEventListener('mouseenter',()=>clearInterval(carouselAuto));
document.getElementById('carouselStage').addEventListener('mouseleave',()=>{carouselAuto=setInterval(()=>carouselMove(1),4500);});

//3d flip cards — "Just you"
document.querySelectorAll('#soloFlipGrid .flip-card').forEach(card=>{
    card.addEventListener('click',()=>{card.classList.toggle('flipped');});
});

setTimeout(()=>launchConfetti(100),800);
setTimeout(()=>launchConfetti(60),2500);

(function(){
    const targets = document.querySelectorAll('section,.card,.flip-card,.masonry-item,.gallery-item,.game-box');
    targets.forEach((el,i)=>{
        if(el.tagName.toLowerCase()==='section'){
            el.classList.add('reveal');
        }   else{
            el.classList.add('reveal','reveal-scale');
            el.style.transitionDelay=(Math.min(i%6,6)*70)+'ms';
        }
    });
    const observer = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
            if(entry.isIntersecting){
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    },{
        threshold:0.12,rootMargin:'0px 0px -40px 0px'
    });
    document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
})();

//Lenis smooth scroll
(function(){
    if(typeof Lenis==='undefined') return;
    const lenis = new Lenis({
        duration: 0.7,
        easing: (t)=>Math.min(1, 1.001 - Math.pow(2, -8 * t)),
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
    });
    function raf(time){
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    window.lenis = lenis;
})();

//Themed custom cursor (rose/gold sparkle, matches page theme)
(function(){
    if(window.matchMedia('(pointer:coarse)').matches) return;
    const dot=document.getElementById('cursor-dot');
    if(!dot) return;
    let dotX=0,dotY=0,mouseX=0,mouseY=0;
    window.addEventListener('mousemove',function(e){
        mouseX=e.clientX; mouseY=e.clientY;
        dot.style.opacity='1';
    });
    document.addEventListener('mousedown',()=>document.body.classList.add('cursor-down'));
    document.addEventListener('mouseup',()=>document.body.classList.remove('cursor-down'));
    document.addEventListener('mouseleave',()=>{ dot.style.opacity='0'; });
    const hoverSelector='a, button, .btn-primary, .btn-ghost, .flip-card, .feeling-pill, .gallery-item, .masonry-item, .carousel-dot, .carousel-nav button, .cake-emoji, .cake-visual, [onclick]';
    document.addEventListener('mouseover',function(e){
        if(e.target.closest && e.target.closest(hoverSelector)) document.body.classList.add('cursor-hover');
    });
    document.addEventListener('mouseout',function(e){
        if(e.target.closest && e.target.closest(hoverSelector)) document.body.classList.remove('cursor-hover');
    });
    function animateCursor(){
        dotX+=(mouseX-dotX)*0.85; dotY+=(mouseY-dotY)*0.85;
        dot.style.transform='translate3d('+dotX+'px,'+dotY+'px,0) translate(-50%,-50%)';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
})();

//Cursor sparkle trail
(function(){
    if(window.matchMedia('(pointer:coarse)').matches) return;
    let lastTime=0;
    const colors=['#F5C842','#E8436A','#FFD6E8','#7B3FA0','#FFFFFF'];
    window.addEventListener('mousemove',function(e){
        const now=this.performance.now();
        if(now-lastTime <70) return;
        lastTime=now;
        const s=this.document.createElement('div');
        s.className='cursor-sparkle';
        s.style.left=e.clientX+'px';
        s.style.top=e.clientY+'px';
        s.style.setProperty('--sx',(Math.random()*16-8)+'px');
        s.style.setProperty('--sy',(10+Math.random()*16)+'px');
        s.style.background='radial-gradient(circle,#fff 0%,'+colors[Math.floor(Math.random()*colors.length)]+' 45%,transparent 80%)';
        document.body.appendChild(s);
        this.setTimeout(()=>s.remove(),900);

    });
})();

//Tap Burst

(function(){
    window.addEventListener('touchstart',function(e){
        if(!e.touches||!e.touches.length) return;
        const t=e.touches[0];
        for(let i=0;i<3;i++){
            const b=this.document.createElement('div');
            b.className='tap-burst';
            b.style.left=t.clientX+'px';
            b.style.top=t.clientY+'px';
            b.style.borderColor=i===0?'rgba(245,200,66,.85)':i===1? 'rgba(232,67,106,.7)':'rgba(255,255,255,.6)';
            b.style.animationDelay=(i*80)+'ms';
            document.body.appendChild(b);
            this.setTimeout(()=>b.remove(),700+i*80);
        }
    },{passive:true});
})();

//stars on mouse move
(function(){
    if(window.matchMedia('(pointer:coarse)').matches) return;
    const nebula=document.getElementById('nebula-glow');
    const starsCanvas=document.getElementById('stars-canvas');
    let targetX=0,targetY=0,curX=0,curY=0;
    window.addEventListener('mousemove',function(e){
        targetX=(e.clientX/this.window.innerWidth-0.5)*2;
        targetY=(e.clientY/this.window.innerHeight-0.5)*2;
    });
    function animateParallax(){
        curX+=(targetX-curX)*0.04;
        curY+=(targetY-curY)*0.04;
        if(nebula) nebula.style.transform='translateZ(0) translate('+(curX*14)+'px,'+(curY*14)+'px)';
        if(starsCanvas) starsCanvas.style.transform='translateZ(0) translate('+(curX*6)+'px,'+(curY*6)+'px)';
        requestAnimationFrame(animateParallax);
    }
    animateParallax();
})();

//shooting star sparkle burst
(function(){
    function spawnTwinkle(){
        const tw=document.createElement('div');
        tw.className='cursor-sparkle';
        tw.style.left=(Math.random()*window.innerWidth)+'px';
        tw.style.top=(Math.random()*window.innerHeight*0.9)+'px';
        tw.style.setProperty('--sx','0px');
        tw.style.setProperty('--sy','0px');
        tw.style.width='3px';
        tw.style.height='3px';
        document.body.appendChild(tw);
        setTimeout(()=>tw.remove(),900);

    }
    setInterval(spawnTwinkle,900);
})();