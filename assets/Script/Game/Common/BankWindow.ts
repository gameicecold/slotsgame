/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { ExternalFun } from "../../External/ExternalFun";
// import { BankFrame } from "../../Model/BankFrame";
// import WindowManager from "../../Model/WindowManager";
// 
// 
// 
// const { ccclass, property } = cc._decorator;
// 
// @ccclass
// export default class BankWindow extends cc.Component {
// 
//     private bankLayer: cc.Node;
// 
//     start() {
//         this.bankLayer = ExternalFun.getPrefabNode("Client/plaza/BankLayer");
//         var nodeAction: cc.Node = this.bankLayer.getChildByName("nodeAction");
//         // this.bankLayer.getComponent(BankLayer).setBankInfo(BankFrame.getInstance().m_bankInfo.cbBankEnable);
//         // this.bankLayer.getComponent(BankLayer).setIsGameBank(true);
//         this.node.getChildByName("content").addChild(this.bankLayer);
// 
//         //重写银行预制体内的交互
//         //关闭按钮
//         var btnCloseNode: cc.Node = nodeAction.getChildByName("node_Opening").getChildByName("btn_close");
//         btnCloseNode.on(cc.Node.EventType.TOUCH_END, this.onClose, this);
//         var btnCloseNode2: cc.Node = nodeAction.getChildByName("node_bank").getChildByName("btn_back");
//         btnCloseNode2.on(cc.Node.EventType.TOUCH_END, this.onClose, this);
//         //透明层
//         var maskNode: cc.Node = nodeAction.getChildByName("node_Opening");
//         maskNode.on(cc.Node.EventType.TOUCH_END, this.onClickMask, this);
//         var maskNode2: cc.Node = nodeAction.getChildByName("node_bank");
//         maskNode2.on(cc.Node.EventType.TOUCH_END, this.onClickMask, this);
// 
//         this.scheduleOnce(() => {
//             nodeAction.getChildByName("node_bank").getChildByName("node_BankOp").getChildByName("slider").getComponent(cc.Slider).progress = 0;
//         }, 0);
//     }
// 
//     private onClose(e: cc.Event.EventTouch): void {
//         WindowManager.instance.closeWindow(this.node);
//     }
// 
//     private onClickMask(e: cc.Event.EventTouch): void {
//         var nodeAction: cc.Node = this.bankLayer.getChildByName("nodeAction");
//         var bg: cc.Node = nodeAction.getChildByName("node_Opening").getChildByName("user_sp_bg");
//         if (bg.getBoundingBox().contains(this.node.getComponent(UITransform).convertToNodeSpaceAR(e.getLocation()))) {
//             return;
//         }
//         WindowManager.instance.closeWindow(this.node);
//     }
// }
