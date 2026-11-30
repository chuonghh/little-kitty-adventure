import { buildWorld } from './world-builder.js';

const titles = [
  'Khu vườn nhà Kitty','Con đường hoa anh đào','Khu rừng nấm khổng lồ','Cây cầu gỗ vượt suối','Lâu đài trong rừng',
  'Ngôi làng tuyết','Hang động băng','Núi tuyết trượt dốc','Hồ băng nứt vỡ','Cung điện băng',
  'Sa mạc cát vàng','Ốc đảo xanh','Kim tự tháp cổ đại','Hang động kho báu','Thành phố sa mạc',
  'Bãi biển nhiệt đới','Rạn san hô','Thành phố dưới đáy biển','Hang động thủy tinh','Cung điện đại dương',
  'Ngôi làng trên mây','Khu rừng phát sáng','Thư viện phép thuật','Tòa tháp thời gian','Lâu đài bóng đêm',
  'Thành phố tương lai','Công viên ánh sáng','Đường đua trên mây','Vùng đất cầu vồng','Ngôi nhà thân yêu'
];
export const journeys=titles.map((title,i)=>({id:String(i+1).padStart(2,'0'),title,world:Math.floor(i/5)+1}));
export async function loadJourney(id,THREE,scene){const {default:config}=await import(`../levels/Level${id}.js`);return {config,world:buildWorld(THREE,scene,config)}}
export function disposeWorld(THREE,world){if(!world)return;world.group.traverse(o=>{if(!o.isMesh)return;o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose()});world.group.parent?.remove(world.group)}
