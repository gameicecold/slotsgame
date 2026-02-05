/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Button, Component, Prefab, ScrollView, Sprite, _decorator, assetManager, v3, Node, instantiate, Label } from "cc";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
const {ccclass, property} = _decorator;


@ccclass("withdrawalGuidanceLayer")
export class withdrawalGuidanceLayer extends Component {

   @property(Button)
   bmodiExi: Button = null;
   @property(Button)
   onBclose: Button = null;
   @property(Label)
   csytxt: Label = null;
   onLoad(){
 
   }
   start () 
   {
      this.bmodiExi.node.on(Node.EventType.TOUCH_END, this.onbmodiExi, this);
      this.onBclose.node.on(Node.EventType.TOUCH_END, this.onClose, this);
      this.csytxt.string = ""+GlobalLanText.getStr("public_coin_str") + GlobalUserItem.lUserScore
      //csytxt
   }

   onDisable(): void {
      ExternalFun.getEventCenter().targetOff(this);
   }
   //OK
   onbmodiExi(){
      ExternalFun.getEventCenter().emit("openwithd");
      AudioPlay.getInstance().playWindowSound(0);
      this.node.removeFromParent();
   }
   // 关闭按钮
   onClose()
   {
      AudioPlay.getInstance().playWindowSound(0);
      this.node.removeFromParent();
   }  
}
