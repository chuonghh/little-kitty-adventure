const KEY='little-kitty-adventure-save-v1';
const fresh=()=>({unlocked:1,levels:{},current:'01',audio:true,coins:0,character:'cream',outfit:'classic',ownedCharacters:['cream'],ownedOutfits:['classic'],face:'natural',furColor:null,eyeColor:'#668e83',ownedFaces:['natural'],inventory:{heart_potion:0,star_bomb:0,shield_charm:0,speed_treat:0,fish_magnet:0},difficulty:'normal'});
const list=value=>Array.isArray(value)?value:[];
export const SaveManager={
  load(){try{const parsed=JSON.parse(localStorage.getItem(KEY)||'{}');const stored=parsed&&typeof parsed==='object'&&!Array.isArray(parsed)?parsed:{};const base=fresh();return {...base,...stored,levels:stored.levels&&typeof stored.levels==='object'&&!Array.isArray(stored.levels)?stored.levels:{},coins:Number.isFinite(Number(stored.coins))?Math.max(0,Number(stored.coins)):0,ownedCharacters:list(stored.ownedCharacters??base.ownedCharacters),ownedOutfits:list(stored.ownedOutfits??base.ownedOutfits),ownedFaces:list(stored.ownedFaces??base.ownedFaces),inventory:{...base.inventory,...(stored.inventory&&typeof stored.inventory==='object'?stored.inventory:{})},difficulty:['easy','normal','hard'].includes(stored.difficulty)?stored.difficulty:'normal'}}catch{return fresh()}},
  save(data){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(error){console.warn('Không lưu được tiến trình Kitty:',error)}},
  reset(){localStorage.removeItem(KEY);return fresh()}
};
