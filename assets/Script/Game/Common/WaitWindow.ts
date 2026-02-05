/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// const { ccclass, property } = cc._decorator;
// 
// @ccclass
// export class WaitWindow extends cc.Component {
// 
//     @property(cc.Sprite)
//     circle: cc.Sprite = null;
// 
//     @property(cc.Sprite)
//     mask: cc.Sprite = null;
// 
//     // @property(cc.Label)
//     // lab_dec: cc.Label = null;
//     @property(cc.Label)
//     labalbd: cc.Label = null;
//     private _misnum = 0;
//     start() {
//         this.mask.node.on(cc.Node.EventType.TOUCH_END, () => { }, this);
//     }
// 
//     showWaitType(showType,strContent:string = ""){
//         this.clearAct();
//         if(showType == 0){
//             this.circle.node.active = false;
//             this.mask.node.active = false;
//         }else if(showType == 1){
//             this.circle.node.active = true;
//             this.mask.node.active = true;
//             this.srawejt();
//         }
//         // if(strContent){
//         //     this.labalbd.string = strContent;
//         // }else{
//             
//         // }
//     }
// 
//     srawejt(){
//         // this.labalbd.string = "Loading";
//         // var seq = cc.sequence(cc.delayTime(0.5),cc.callFunc(()=>{
//         //     var ser = "Loading";
//         //     if(this._misnum == 0){
//         //         ser = "Loading."
//         //     }else if(this._misnum == 1){
//         //         ser = "Loading.."
//         //     }else if(this._misnum >= 2){
//         //         ser = "Loading..."
//         //     }
//         //     this.labalbd.string = ser;
//         //     this._misnum++;
//         //     if(this._misnum>2)this._misnum = 0;
//         // },this,null));
//         // var rep = cc.repeatForever(seq);
//         // this.node.runAction(rep);
//     }
//     clearAct(){
//         this.node.stopAllActions();
//         // this.labalbd.string = "";
//         this._misnum = 0;
//     }
//     
// }
