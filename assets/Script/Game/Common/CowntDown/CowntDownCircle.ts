/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// /*
//  * @Author: your name
//  * @Date: 2022-01-21 15:08:03
//  * @LastEditTime: 2022-02-08 16:06:06
//  * @LastEditors: your name
//  * @Description: 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
//  * @FilePath: \RummyMajia246\assets\Script\Game\Common\CowntDown\CowntDownCircle.ts
//  */
// 
// const {ccclass, property} = cc._decorator;
// 
// @ccclass
// export class CircleCD extends cc.Component {
// 
//     @property(cc.Sprite)
//     sprCircle: cc.Sprite = null;
//     @property(cc.Label)
//     labcountdown: cc.Label = null;
// 
//     // LIFE-CYCLE CALLBACKS:
// 
//     // onLoad () {}
// 
//     private oneTime = 0;
//     private remainingTime = 0;
// 
//     private curTime:number = 0;
//     start () {
// 
//     }
// 
//     playCircle(time:number, beginRange:number = 1){
//         // this.completeClock();
//         this.sprCircle.node.active = true;
//         if (this.labcountdown!=null) {
//             this.labcountdown.node.active = true;
//         }
//     
//         this.curTime = time;
//         
//         var spr =this.sprCircle;
//         spr.fillRange = beginRange;
//         this.schedule(this.timeFun,0);
// 
//     }
// 
//     private timeFun(delt: number){
//         var spr =this.sprCircle;
//         this.oneTime += delt;
//         if(this.oneTime >= 1){
//             this.oneTime=0;
//         }
// 
//         var frange = delt/this.curTime;
//         spr.fillRange -= frange;
// 
//         if (this.labcountdown!=null&&this.curTime >0) {
//             this.labcountdown.string =  Math.round((spr.fillRange/65*1000)).toString();
//         }
//         if (spr.fillRange <= 0) {
//             spr.fillRange = 1;
//             this.completeClock();
//         }
//     }
// 
//     public completeClock(){
//         if(this.timeFun != null){
//             this.unschedule(this.timeFun);
//         }
//         
//         this.sprCircle.node.active = false;
//         this.sprCircle.node.stopAllActions();
//     }
// 
//     // update (dt) {}
// }
