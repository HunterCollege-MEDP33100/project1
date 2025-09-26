let currentDecade = 0;
const decades = ['1920s', '1950s', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

let audioContext;
let isPlaying = false;

function startJourney() {
    document.getElementById('hero').style.transform = 'translateY(-100%)';
    document.getElementById('hero').style.transition = 'transform 1s ease-out';
    document.getElementById('timeline-container').style.display = 'block';
    
    
    setTimeout(() => {
        initTimelineHandlers();
    }, 100);
    
    setTimeout(() => {
        document.getElementById('hero').style.display = 'none';
        showDecade(currentDecade);
    }, 1000);
}

function showDecade(index) {

    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, i) => {
        item.classList.toggle('active', i === index);
    });

   
    const targetSection = document.querySelector(`[data-decade="${decades[index]}"]`);
    if (targetSection) {
        setTimeout(() => {
            targetSection.classList.add('active');
        }, 100);
    }

    // Scroll to content
    setTimeout(() => {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }, 200);
}

function nextDecade() {
    if (currentDecade < decades.length - 1) {
        currentDecade++;
        showDecade(currentDecade);
        playTransitionSound();
    }
}

function prevDecade() {
    if (currentDecade > 0) {
        currentDecade--;
        showDecade(currentDecade);
        playTransitionSound();
    }
}

function initTimelineHandlers() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    console.log('Initializing timeline handlers for', timelineItems.length, 'items');
    
    timelineItems.forEach((item, index) => {
        
        item.replaceWith(item.cloneNode(true));
    });
    

    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Timeline item clicked:', index, decades[index]);
            currentDecade = index;
            showDecade(currentDecade);
            playTransitionSound();
        });
        
      
        item.addEventListener('mousedown', () => {
            item.style.transform = 'scale(0.95)';
        });
        
        item.addEventListener('mouseup', () => {
            item.style.transform = item.classList.contains('active') ? 'scale(1.2)' : 'scale(1.1)';
        });
    });
}


document.addEventListener('DOMContentLoaded', () => {
    
    initTimelineHandlers();
});


function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playSound() {
    initAudio();
    
    if (isPlaying) {
        return;
    }
    
    isPlaying = true;
    document.querySelector('.sound-trigger').classList.add('playing');
    

    const decadeFrequencies = {
        '1920s': [523.25, 659.25, 783.99], 
        '1950s': [440, 554.37, 659.25], 
        '1960s': [349.23, 440, 523.25], 
        '1970s': [293.66, 369.99, 440], 
        '1980s': [523.25, 698.46, 880], 
        '1990s': [220, 293.66, 369.99], 
        '2000s': [440, 587.33, 739.99], 
        '2010s': [493.88, 659.25, 830.61], 
        '2020s': [261.63, 329.63, 392] 
    };
    
    const currentDecadeName = decades[currentDecade];
    const frequencies = decadeFrequencies[currentDecadeName];
    
  
    frequencies.forEach((freq, index) => {
        setTimeout(() => {
            playTone(freq, 0.3, 0.1);
        }, index * 200);
    });
    
    setTimeout(() => {
        isPlaying = false;
        document.querySelector('.sound-trigger').classList.remove('playing');
    }, 1000);
}

function playTone(frequency, duration, volume) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function playTransitionSound() {
    initAudio();

    playTone(440, 0.1, 0.1);
    setTimeout(() => playTone(523.25, 0.1, 0.1), 50);
}


const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);


document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.content-section').forEach(section => {
        observer.observe(section);
    });
});


document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.makeup-image').forEach(image => {
        image.addEventListener('mouseenter', () => {
            image.style.transform = 'scale(1.05)';
            image.style.transition = 'transform 0.3s ease';
        });
        
        image.addEventListener('mouseleave', () => {
            image.style.transform = 'scale(1)';
        });
        
        image.addEventListener('click', () => {
           
            initAudio();
            playTone(200, 0.1, 0.05); 
        });
    });
});


document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextDecade();
    } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevDecade();
    } else if (e.key === 'Enter') {
        e.preventDefault();
        if (document.getElementById('hero').style.display !== 'none') {
            startJourney();
        }
    }
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
         
            nextDecade();
        } else {
            
            prevDecade();
        }
    }
}


window.addEventListener('load', () => {
   
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.getElementById('hero');
        if (hero.style.display !== 'none') {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

   
    const titles = document.querySelectorAll('.decade-info h2');
    titles.forEach(title => {
        const text = title.textContent;
        title.textContent = '';
        title.style.borderRight = '2px solid #d4af37';
        
        let i = 0;
        const typeInterval = setInterval(() => {
            title.textContent += text.charAt(i);
            i++;
            if (i === text.length) {
                clearInterval(typeInterval);
                setTimeout(() => {
                    title.style.borderRight = 'none';
                }, 500);
            }
        }, 100);
    });
});


function createParticles() {
    const container = document.body;
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: #d4af37;
            border-radius: 50%;
            pointer-events: none;
            animation: float ${2 + Math.random() * 3}s ease-in-out infinite;
            left: ${Math.random() * 100}vw;
            top: ${Math.random() * 100}vh;
            opacity: ${0.3 + Math.random() * 0.4};
            z-index: 1;
        `;
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 5000);
    }
}


document.addEventListener('click', initAudio, { once: true });
document.addEventListener('keydown', initAudio, { once: true });
document.addEventListener('touchstart', initAudio, { once: true });



document.addEventListener('DOMContentLoaded', () => {
    const timelineItems = Array.from(document.querySelectorAll('.timeline-item'));
    const sections = Array.from(document.querySelectorAll('.content-section'));
    let decades = timelineItems.map(item => item.dataset.decade).filter(Boolean);
  
   
    if (decades.length === 0) {
      decades = sections.map(s => s.dataset.decade || '');
    }
  

    window.currentDecade = 0;
    window.audioContext = null;
  
    function initAudio() {
      if (!window.audioContext) {
        try {
          window.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
       
          console.warn('Audio not available', e);
        }
      }
    }
  
    function playTone(freq = 440, duration = 0.08, volume = 0.06) {
      try {
        initAudio();
        if (!window.audioContext) return;
        const ac = window.audioContext;
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = 'sine';
        o.frequency.value = freq;
        g.gain.setValueAtTime(volume, ac.currentTime);
        o.connect(g);
        g.connect(ac.destination);
        o.start();
        o.stop(ac.currentTime + duration);
        
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + duration);
      } catch (e) {
       
      }
    }
  
    function playTransitionSound() {
      playTone(440, 0.06, 0.05);
      setTimeout(() => playTone(523.25, 0.06, 0.05), 60);
    }
  
    function scrollToSectionWithOffset(target) {
      if (!target) return;
      const timeline = document.getElementById('timeline-container');
      const offset = (timeline && getComputedStyle(timeline).display !== 'none') ? timeline.offsetHeight + 8 : 0;
      const rect = target.getBoundingClientRect();
      const absoluteTop = window.pageYOffset + rect.top - offset;
      window.scrollTo({ top: absoluteTop, behavior: 'smooth' });
    }
  
    function showDecade(index) {
      if (typeof index !== 'number') return;
      if (index < 0 || index >= decades.length) return;
      window.currentDecade = index;
  

      timelineItems.forEach((it, i) => it.classList.toggle('active', i === index));
  
   
      sections.forEach(s => s.classList.remove('active'));
      const targetDecade = decades[index];
      const targetSection = document.querySelector(`.content-section[data-decade="${targetDecade}"]`);
      if (targetSection) {
        targetSection.classList.add('active');
       
        scrollToSectionWithOffset(targetSection);
      } else {
        console.warn('No section found for decade:', targetDecade);
      }
    }
  
    function nextDecade() {
      if (window.currentDecade < decades.length - 1) {
        showDecade(window.currentDecade + 1);
        playTransitionSound();
      }
    }
    function prevDecade() {
      if (window.currentDecade > 0) {
        showDecade(window.currentDecade - 1);
        playTransitionSound();
      }
    }
  
 
    window.showDecade = showDecade;
    window.nextDecade = nextDecade;
    window.prevDecade = prevDecade;
    window.playTransitionSound = playTransitionSound;
  

    timelineItems.forEach((item, index) => {
      if (item.dataset.bound) return; 
      item.addEventListener('click', (e) => {
        e.preventDefault();
        console.log('Timeline clicked:', index, item.dataset.decade);
        showDecade(index);
        playTransitionSound();
      });
      item.dataset.bound = 'true';
    });
  
   
    document.querySelectorAll('.navigation-buttons .nav-btn').forEach(btn => {
      if (btn.dataset.bound) return;
      const txt = btn.textContent.trim().toLowerCase();
      if (txt.includes('next')) btn.addEventListener('click', nextDecade);
      else if (txt.includes('previous') || txt.includes('prev')) btn.addEventListener('click', prevDecade);
      btn.dataset.bound = 'true';
    });
  
  
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextDecade();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevDecade();
      } else if (e.key === 'Enter') {
  
        const hero = document.getElementById('hero');
        if (hero && hero.style.display !== 'none') {
          startJourney();
        }
      }
    });
  
  
    let touchStartX = 0;
    document.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; });
    document.addEventListener('touchend', e => {
      const touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 50) {
        if (diff > 0) nextDecade();
        else prevDecade();
      }
    });
  

    showDecade(window.currentDecade || 0);
  

    window.startJourney = function () {
      const hero = document.getElementById('hero');
      const timelineContainer = document.getElementById('timeline-container');
      if (!hero || !timelineContainer) return;
  
      hero.style.transition = 'transform 0.9s ease-out, opacity 0.5s ease-out';
      hero.style.transform = 'translateY(-100%)';
      hero.style.opacity = '0';
  
      setTimeout(() => {
        hero.style.display = 'none';
        timelineContainer.style.display = 'block';
       
        showDecade(window.currentDecade || 0);
      }, 850);
    };
  
    // init audio on first user interaction (to satisfy browser autoplay rules)
    document.addEventListener('click', initAudio, { once: true });
    document.addEventListener('keydown', initAudio, { once: true });
    document.addEventListener('touchstart', initAudio, { once: true });
  });
  function playEraSpecificSound(eraName) {
    initAudio();
    
    if (isPlaying) {
        return;
    }
    
    isPlaying = true;
    const soundTrigger = document.querySelector('.sound-trigger');
    if (soundTrigger) soundTrigger.classList.add('playing');
    
    // Create unique sound patterns for each era
    switch(eraName) {
        case '1920s':
           
            playJazzSequence();
            break;
        case '1950s':
            
            playClassicHollywoodSequence();
            break;
        case '1960s':
            
            playModSequence();
            break;
        case '1970s':
   
            playDiscoSequence();
            break;
        case '1980s':
            
            playSynthPopSequence();
            break;
        case '1990s':
          
            playGrungeSequence();
            break;
        case '2000s':
           
            playY2KSequence();
            break;
        case '2010s':
 
            playEDMSequence();
            break;
        case '2020s':
           
            playMinimalistSequence();
            break;
        default:
            playDefaultSequence();
    }
    
    setTimeout(() => {
        isPlaying = false;
        if (soundTrigger) soundTrigger.classList.remove('playing');
    }, 2500);
}

function playJazzSequence() {
  
    const times = [0, 150, 300, 500, 650, 900];
    const notes = [261.63, 329.63, 392, 523.25, 440, 349.23];
    const durations = [0.2, 0.15, 0.25, 0.3, 0.2, 0.4];
    
    times.forEach((time, i) => {
        setTimeout(() => {
            playTone(notes[i], durations[i], 0.08, 'triangle');
           
            setTimeout(() => playTone(notes[i] * 1.5, durations[i] * 0.5, 0.04, 'sine'), 50);
        }, time);
    });
}

function playClassicHollywoodSequence() {
   
    const chord1 = [440, 554.37, 659.25]; // A major
    const chord2 = [493.88, 622.25, 739.99]; // B major
    const chord3 = [523.25, 659.25, 783.99]; // C major
    
    [chord1, chord2, chord3].forEach((chord, chordIndex) => {
        chord.forEach((freq, noteIndex) => {
            setTimeout(() => {
                playTone(freq, 0.8, 0.06, 'sawtooth');
            }, chordIndex * 600 + noteIndex * 50);
        });
    });
}

function playModSequence() {

    const frequencies = [349.23, 440, 523.25, 698.46];
    frequencies.forEach((freq, i) => {
        setTimeout(() => {
           
            const oscillator = audioContext.createOscillator();
            const tremolo = audioContext.createOscillator();
            const tremoloGain = audioContext.createGain();
            const mainGain = audioContext.createGain();
            
            oscillator.frequency.value = freq;
            tremolo.frequency.value = 6; // 6Hz tremolo
            
            oscillator.connect(mainGain);
            tremolo.connect(tremoloGain.gain);
            mainGain.connect(audioContext.destination);
            tremoloGain.connect(mainGain.gain);
            
            tremoloGain.gain.value = 0.03;
            mainGain.gain.value = 0.05;
            
            oscillator.start();
            tremolo.start();
            oscillator.stop(audioContext.currentTime + 0.5);
            tremolo.stop(audioContext.currentTime + 0.5);
        }, i * 200);
    });
}

function playDiscoSequence() {
 
    const bassLine = [110, 146.83, 110, 130.81, 110, 164.81, 146.83];
    const rhythm = [0, 250, 500, 750, 1000, 1250, 1500];
    
    rhythm.forEach((time, i) => {
        setTimeout(() => {
            playTone(bassLine[i], 0.2, 0.1, 'sawtooth');
           
            setTimeout(() => {
                playNoise(0.05, 0.02);
            }, 100);
        }, time);
    });
}

function playSynthPopSequence() {

    const arpeggio = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25];
    arpeggio.forEach((freq, i) => {
        setTimeout(() => {
            playTone(freq, 0.3, 0.08, 'square');
           
            setTimeout(() => {
                playTone(freq, 0.2, 0.03, 'square');
            }, 100);
        }, i * 150);
    });
}

function playGrungeSequence() {

    const powerChords = [
        [164.81, 246.94], // E5
        [146.83, 220], // D5
        [130.81, 196] // C5
    ];
    
    powerChords.forEach((chord, i) => {
        setTimeout(() => {
            chord.forEach(freq => {
                
                playTone(freq, 0.6, 0.06, 'sawtooth');
                playTone(freq * 2, 0.6, 0.02, 'square'); 
            });
        }, i * 400);
    });
}

function playY2KSequence() {
   
    const sequence = [523.25, 698.46, 880, 1174.66, 880, 698.46];
    sequence.forEach((freq, i) => {
        setTimeout(() => {
           
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            osc.connect(gain);
            gain.connect(audioContext.destination);
            
            osc.frequency.setValueAtTime(freq, audioContext.currentTime);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.8, audioContext.currentTime + 0.1);
            gain.gain.setValueAtTime(0.08, audioContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);
            
            osc.start();
            osc.stop(audioContext.currentTime + 0.2);
        }, i * 120);
    });
}

function playEDMSequence() {
   
    [440, 493.88, 554.37, 622.25].forEach((freq, i) => {
        setTimeout(() => {
            playTone(freq, 0.15, 0.06, 'sawtooth');
        }, i * 100);
    });
    
    
    setTimeout(() => {
        playTone(130.81, 0.8, 0.12, 'square'); 
        playTone(523.25, 0.4, 0.08, 'sawtooth'); 
    }, 500);
}

function playMinimalistSequence() {
   
    const naturalScale = [261.63, 293.66, 329.63, 392, 440];
    naturalScale.forEach((freq, i) => {
        setTimeout(() => {
            playTone(freq, 0.6, 0.04, 'sine');
            
            setTimeout(() => {
                playTone(freq * 1.002, 0.6, 0.02, 'sine');
            }, 20);
        }, i * 300);
    });
}

function playDefaultSequence() {
    const notes = [440, 523.25, 659.25];
    notes.forEach((freq, i) => {
        setTimeout(() => playTone(freq, 0.3, 0.06), i * 200);
    });
}

function playSound() {
    const currentDecadeName = window.currentDecade !== undefined ? 
        decades[window.currentDecade] : '1920s';
    playEraSpecificSound(currentDecadeName);
}



function restartJourney() {
    window.location.reload();
}
