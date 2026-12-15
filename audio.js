import {wordSlug,speechDecision} from './core.js';
export class SoundStudio{
 constructor(prefs,onSpeaking){this.prefs=prefs;this.onSpeaking=onSpeaking;this.track=null;this.started=false;this.last={word:'',time:0};this.token=0;this.music=new Audio();this.music.loop=true;this.music.preload='none';this.music.setAttribute('data-audio','album-music');this.music.hidden=true;this.voice=new Audio();this.voice.preload='auto';this.voice.setAttribute('data-audio','word-narration');this.voice.hidden=true;document.body.append(this.music,this.voice);this.speaking=false;this.context=null;document.addEventListener('visibilitychange',()=>{if(document.hidden){this.music.pause();this.stopVoice();}else this.playMusic();});}
 start(album){this.started=true;this.changeAlbum(album);}
 changeAlbum(album){if(this.track===album){this.playMusic();return;}this.track=album;this.music.pause();this.music.src=`audio/${album}.mp3`;this.music.load();this.playMusic();}
 playMusic(){this.music.volume=(this.prefs.musicVolume??.35)*(this.speaking?.22:1);if(this.started&&this.prefs.music&&!document.hidden)this.music.play().catch(()=>{});else this.music.pause();}
 update(){this.playMusic();if(!this.prefs.voice)this.stopVoice();}
 stopVoice(){this.token++;this.voice.pause();this.voice.onended=this.voice.onerror=null;if('speechSynthesis'in window)speechSynthesis.cancel();this.speaking=false;this.onSpeaking(false);this.playMusic();}
 speak(word,force=false){
  if(!this.prefs.voice||!speechDecision(this.last,word,performance.now(),force))return;
  this.stopVoice();this.last={word,time:performance.now()};const token=++this.token;
  this.speaking=true;this.onSpeaking(true,word);this.playMusic();
  const done=()=>{if(token!==this.token)return;this.speaking=false;this.onSpeaking(false,word);this.playMusic();};
  let usedFallback=false;const fallback=()=>{if(token!==this.token||usedFallback)return;usedFallback=true;if(!('speechSynthesis'in window)){done();return;}const u=new SpeechSynthesisUtterance(word);u.lang='en-US';u.rate=.84;const voices=speechSynthesis.getVoices();u.voice=voices.find(v=>v.lang==='en-US'&&/female|jenny|samantha|aria/i.test(v.name))||voices.find(v=>v.lang.startsWith('en'))||null;u.onend=u.onerror=done;speechSynthesis.speak(u);};
  this.voice.src=`audio/voice/${wordSlug(word)}.mp3`;this.voice.onended=done;this.voice.onerror=fallback;this.voice.play().catch(fallback);
 }
 effect(type='pop'){
  if(!this.prefs.effects)return;
  try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;this.context??=new C();if(this.context.state==='suspended')this.context.resume();const t=this.context.currentTime,o=this.context.createOscillator(),g=this.context.createGain();o.type='sine';o.frequency.setValueAtTime(type==='sparkle'?780:460,t);o.frequency.exponentialRampToValueAtTime(type==='sparkle'?1450:680,t+.09);g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g).connect(this.context.destination);o.start(t);o.stop(t+.15);}catch{}
 }
}
