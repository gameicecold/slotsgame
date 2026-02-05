/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { GameFrameEngine } from "../../Model/GameFrameEngine";
// import { PublicDefine } from "../../Model/PublicDefine";
// import WindowManager from "../../Model/WindowManager";
// import { GlobalUserItem } from "../../Model/GlobalUserItem";
// 
// const { ccclass, property } = cc._decorator;
// 
// @ccclass
// export default class ExitWindow extends cc.Component {
// 
//     @property(cc.ScrollView)
//     scrollRule: cc.ScrollView = null;
//     @property(cc.Node)
//     contentRule: cc.Node = null;
// 
//     start() {
//         var self: ExitWindow = this;
//         for (var i = 0, len = GlobalUserItem.listRule.length; i < len; i++) {
//             if (GlobalUserItem.listRule[i].KindID == GameFrameEngine.getInstance()._kindID) {
//                 cc.loader.load({ url: GlobalUserItem.listRule[i].RuleImg, type: 'png' }, function (err, texture) {
//                     // Use texture to create sprite frame
//                     if (err)
//                         return;
//                     var node: cc.Node = new cc.Node();
//                     var sp: cc.Sprite = node.addComponent(cc.Sprite);
//                     sp.spriteFrame = new cc.SpriteFrame(texture);
//                     sp.sizeMode = cc.Sprite.SizeMode.RAW;
//                     node.setAnchorPoint(cc.v2(0.5, 1));
//                     self.contentRule.addChild(node);
//                 });
//             }
//         }
//     }
// }
