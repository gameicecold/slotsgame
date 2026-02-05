
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { CardData as CardData } from "./CommonCardData";
// import { ExternalFun } from "../../../External/ExternalFun";
// 
// const { ccclass, property } = cc._decorator;
// 
// @ccclass
// export class CardUI extends cc.Component {
// 
//     @property(cc.Sprite)
//     card: cc.Sprite = null;
//     @property(cc.Node)
//     shadow: cc.Node = null;
//     @property(cc.Node)
//     LZNode: cc.Node = null;
//     
//     private _touched: boolean = false;
//     private _selected: boolean = false;
//     private cardDate: CardData;
//     private posNum:number = 0;
//     private selectDistance = 15;
//     private angle = 0;
// 
//     // onLoad () {}
// 
//     start() {
// 
//     }
// 
//     setData(cardData: CardData): void {
//         this.cardDate = cardData;
//         //this.node.getChildByName("card").getComponent(cc.Sprite).spriteFrame = ExternalFun.getAtlasSpriteFrame("Game/CallBreak/Card/ddzPoker", this.cardDate.getCardSkin());
//         var id;
//         if(this.cardDate.getColor() == 4){
//             id = this.cardDate.getIndex()==14?53:54;
//             var name = "ddzPoker"+id+"_rummy";
//             var spriteFrame = ExternalFun.ResourceSp.getCardFrame(name);
//             this.node.getChildByName("card").getComponent(cc.Sprite).spriteFrame = spriteFrame;
//         }else{
//             id = this.cardDate.getColor()*13 + this.cardDate.getIndex();
//             var spriteFrame = ExternalFun.ResourceSp.getCardName(id);
//             this.node.getChildByName("card").getComponent(cc.Sprite).spriteFrame = spriteFrame;
//         }
//         
//     }
// 
//     private _groupIndex = -1;
//     get GroupIndex(){
//         return this._groupIndex;
//     }
//     set GroupIndex(index){
//         this._groupIndex = index;
//     }
//     private _index = -1;
//     get IndexNumber(){
//         return this._index;
//     }
//     set IndexNumber(index){
//         this._index = index;
//     }
// 
//     get CardId(){
//         return this.cardDate.id;
//     }
// 
//     // update (dt) {}
//     get touched() {
//         return this._touched;
//     }
// 
//     set touched(t: boolean) {
//         this._touched = t;
//         //this.card.node.color = t ? new cc.Color(200, 200, 200, 255) : new cc.Color(255, 255, 255, 255);
//     }
// 
//     get selected() {
//         return this._selected;
//     }
// 
//     set selected(s: boolean) {
//         this._selected = s;
//         // this.node.stopAllActions();
//         // var deltvec2 = this.getMoveVec2();
//         var x = 0;
//         var y = 0;
//         if (s) {
//             x = this.orinPos.x;
//             y = this.orinPos.y + 15;
//         }
//         else {
//             x = this.orinPos.x;
//             y = this.orinPos.y;
//         }
//         //this.node.runAction(cc.moveTo(0.1, x, y));
//         this.node.x = x;
//         this.node.y = y;
//     }
//     public getDackPos(){
//         var deltvec2 = this.getMoveVec2();
//         var x=0;var y=0;
//         if(this.dackStatus){
//             x = this.node.x + deltvec2.x;
//             y = this.node.y + deltvec2.y;
//         }else{
//             x = this.node.x - deltvec2.x;
//             y = this.node.y - deltvec2.y;
//         }
//         return new cc.Vec2(x,y);
//     
//     }
//     private dackStatus = false;
//     public setDack(isShow){
//         this.shadow.active = isShow;
//         this.dackStatus = isShow;
//         // if(isShow){
//         //     this.node.y = 30;
//         // }else{
//         //     this.node.y = 0;
//         // }
//         //this.setOutcardHight(isShow);
//     }
//     public setOutcardHight(isShoW){
//         var deltvec2 = this.getMoveVec2();
//         var x=0;var y=0;
//         if(isShoW){
//             x = this.orinPos.x - deltvec2.x;
//             y = this.orinPos.y - deltvec2.y;
//         }else{
//             x = this.orinPos.x + deltvec2.x;
//             y = this.orinPos.y + deltvec2.y;
//         }
//         this.node.x = x;
//         this.node.y = y;
//     }
// 
//     public setPosNum(posNum){
//         this.posNum = posNum;
//     }
//     public setAngle(angle){
//         this.angle = angle;
//     }
// 
//     getMoveVec2():cc.Vec2{
//         var selectDistance = this.selectDistance;
//         var sinVaule = Math.PI/180*this.angle;
//         var cos = Math.cos(sinVaule);
//         var sin = Math.sin(sinVaule);
//         var x = selectDistance*cos;
//         var y = selectDistance*sin;
//         var moveDelt = new cc.Vec2(x,y);
//         return moveDelt;
//     }
// 
//     private _moving = false;
//     set isMoving(isShow){
//         this._moving = isShow;
//     }
//     get isMoving(){
//         return this._moving;
//     }
// 
//     private _orinPos = new cc.Vec2();
//     get orinPos() {
//         return this._orinPos;
//     }
//     set orinPos(pos:cc.Vec2) {
//         this._orinPos = pos;
//     }
// 
//     private _touchClick = false;
//     private clickNum = 0;
//     get touchClick() {
//         return this._touchClick;
//     }
//     set touchClick(click:boolean) {
//         this._touchClick = click;
// 
//     }
// 
//     private clickTimer = null;
//     setTouchClick(){
//         this.clickNum ++;
//         if(this.clickNum == 2){
//             this.touchClick = true;
//             //this.clearTouch();
//         }else{
//             this.clickTimer = setTimeout(function(){
//                 this.clearTouch();
//             }.bind(this),500);
//         }
//     }
//     clearTouch(){
//         this.clickNum = 0;
//         if(this.clickTimer){
//             clearTimeout(this.clickTimer);
//             this.clickTimer = null;
//             this.touchClick = false;
//         }
//     }
// 
//     private _isLZ = false;
//     set LZTag(islz){
//         this._isLZ = islz;
//         this.LZNode.active = islz;
//     }
//     setLZPos(){
//         this.LZNode.setPosition(cc.v2(6.636,66.274));
//     }
// }
