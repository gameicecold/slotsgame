/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { tagMobileUserInfoHead } from "../../Head/CMD_GameServer";
// import { HeadSprite } from "../../External/HeadSprite";
// import GameTool from "../GameTool";
// import SceneManager from "../../Model/SceneManager";
// import { ExternalFun } from "../../External/ExternalFun";
// import WindowManager from "../../Model/WindowManager";
// import { GameFrameEngine } from "../../Model/GameFrameEngine";
// import { GlobalUserItem } from "../../Model/GlobalUserItem";
 //import { GlobalLanText } from "../../../Script/Lan/GlobalLanText";
// 
// const { ccclass, property } = cc._decorator;
// 
// @ccclass
// export class HeadTipWindow extends cc.Component {
// 
//     @property(cc.Label)
//     nameTxt: cc.Label = null;
//     @property(cc.Label)
//     idTxt: cc.Label = null;
//     @property(cc.Label)
//     moneyTxt: cc.Label = null;
//     @property(cc.Label)
//     signTxt: cc.Label = null;
//     @property(cc.Label)
//     costTxt: cc.Label = null;
//     @property(cc.Sprite)
//     head: cc.Sprite = null;
//     @property(cc.ScrollView)
//     scrollProp: cc.ScrollView = null;
//     @property(cc.Node)
//     contentProp: cc.Node = null;
//     private chairID: number = -1;
//     private postion: cc.Vec2;
// 
//     private userData: tagMobileUserInfoHead;
// 
//     public static interactType: string[] = ["", "chun", "hua", "fanqie", "ji", "jidan", "zan"];
// 
//     start() {
//         cc.Canvas.instance.node.on(cc.Node.EventType.SIZE_CHANGED, this.onPostionChanged, this);
//         this.initProp();
//         this.onPostionChanged(null);
//     }
// 
//     private initProp(): void {
//         if (!this.scrollProp) return;
//         var keys: string[] = Object.keys(GlobalUserItem.interactList);
//         for (var i = 0, len = keys.length; i < len; i++) {
//             var node: cc.Node = new cc.Node();
//             var sp: cc.Sprite = node.addComponent(cc.Sprite);
//             sp.sizeMode = cc.Sprite.SizeMode.RAW;
//             sp.spriteFrame = ExternalFun.getAtlasSpriteFrame("Client/GameCommon/HeadTip/headTip", "prop_" + keys[i]);
//             this.contentProp.addChild(node);
//             node.name = "" + keys[i];
//             node.on(cc.Node.EventType.TOUCH_END, this.onSendInteract, this);
//         }
//         this.costTxt.string = "道具消耗" + GlobalUserItem.interactCost;
//         this.scheduleOnce(() => { this.scrollProp.scrollToOffset(cc.v2(0, 0)) }, 0);
//     }
// 
//     private onSendInteract(e: cc.Event.EventTouch): void {
//         var index: number = Number(e.target.name);
//         WindowManager.instance.closeWindow(this.node);
//         GameFrameEngine.getInstance().SendInteract(index, this.chairID);
//     }
// 
//     setContent(data: tagMobileUserInfoHead, chairID: number, postion: cc.Vec2): void {
//         this.chairID = chairID;
//         this.postion = postion;
//         this.userData = data;
//         this.nameTxt.string = ExternalFun.stringEllipsis(data.szNickName, 28, 200);
//         this.idTxt.string = GlobalLanText.getStr("headTipWindow_string1") + data.dwGameID;
//         this.moneyTxt.string = GameTool.getGoldText2(data.lScore);
//         this.signTxt.string = ("" != data.szSign && undefined != data.szSign) ? data.szSign : "此人很懒，没有签名";
//         HeadSprite.showHeadImg(this.head.node, data, false);
//     }
// 
//     //屏幕适配
//     onPostionChanged(e: cc.Event.EventCustom): void {
//         var position: cc.Vec2 = SceneManager.getInstance().currMainContent.convertToWorldSpaceAR(this.postion);
//         var contentNode: cc.Node = this.node.getChildByName("content");
//         contentNode.setPosition(position.sub(cc.v2(cc.winSize.width / 2, cc.winSize.height / 2)));
//     }
// 
//     onDisable(): void {
//         cc.Canvas.instance.node.off(cc.Node.EventType.SIZE_CHANGED, this.onPostionChanged, this);
//     }
// }
