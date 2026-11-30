const KEY='little-kitty-adventure-save-v1';
const fresh=()=>({unlocked:1,levels:{},current:'01',audio:true});
export const SaveManager={load(){try{return {...fresh(),...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{return fresh()}},save(data){localStorage.setItem(KEY,JSON.stringify(data))},reset(){localStorage.removeItem(KEY);return fresh()}};
