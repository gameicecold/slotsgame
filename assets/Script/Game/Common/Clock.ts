/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { GameFrameEngine } from "../../Model/GameFrameEngine";
// 
// const { ccclass, property } = cc._decorator;
// 
// @ccclass
// export default class Clock extends cc.Component {
// 
//     @property(cc.Label)
//     timeTxt: cc.Label = null;
// 
//     private pram: any;//用来显示麻将的指向等
// 
//     // LIFE-CYCLE CALLBACKS:
// 
//     private time: number = -1;
// 
//     onLoad() {
//         this.node.active = false;cc.game.addPersistRootNode
//         GameFrameEngine.getInstance().getEventCenter().on("START_TIMER", this.onStartTimer, this);
//         GameFrameEngine.getInstance().getEventCenter().on("STOP_TIMER", this.onStopTimer, this);
//     }
// 
//     onStartTimer(e: cc.Event.EventCustom): void {
//         this.onStopTimer(null);
//         this.time = Number(e[0]);
//         this.pram = e[1];
//         //各游戏额外处理，比如麻将中的东南西北指向
//         GameFrameEngine.getInstance().getEventCenter().emit("HANDLE_CLOCK", [this.pram]);
//         this.node.active = true;
//         this.timeTxt.string = this.time < 10 ? "0" + this.time : "" + this.time;
//         this.schedule(this.onTimer, 1, cc.macro.REPEAT_FOREVER);
//     }
// 
//     onStopTimer(e: cc.Event.EventCustom): void {
//         this.unschedule(this.onTimer);
//         this.node.active = false;
//         GameFrameEngine.getInstance().getEventCenter().emit("HANDLE_CLOCK_SUBTIME", [this.pram,this.time]);
//     }
// 
//     private onTimer(dt: number): void {
//         this.time--;
//         
//         if (this.time < 0) {
//             this.onStopTimer(null);
//             
//             return;
//         }
//         GameFrameEngine.getInstance().getEventCenter().emit("HANDLE_CLOCK_SUBTIME", [this.pram,this.time]);
//         this.timeTxt.string = this.time < 10 ? "0" + this.time : "" + this.time;
//         
//     }
// 
//     onDestroy(): void {
//         this.unschedule(this.onTimer);
//     }
// }
