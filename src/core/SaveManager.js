const KEY='little-kitty-adventure-save-v1';
const fresh=()=>({unlocked:1,levels:{},current:'01',audio:true,coins:0,character:'cream',outfit:'classic',ownedCharacters:['cream'],ownedOutfits:['classic']});
export const SaveManager={load(){try{return {...fresh(),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return fresh()}},save(data){localStorage.setItem(KEY,JSON.stringify(data))},reset(){localStorage.removeItem(KEY);return fresh()}};
