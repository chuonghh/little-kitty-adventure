export class GameManager {
  constructor({onState=()=>{}}={}){this.state={screen:'menu',level:'01',started:false};this.onState=onState}
  start(level){this.state={...this.state,level,screen:'game',started:true};this.onState(this.state)}
  pause(){this.state={...this.state,screen:'menu',started:false};this.onState(this.state)}
  finish(){this.state={...this.state,screen:'victory',started:false};this.onState(this.state)}
  gameOver(){this.state={...this.state,screen:'gameover',started:false};this.onState(this.state)}
}
