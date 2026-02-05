import { _decorator, Component, Label, Sprite, game, log, Event, Color, director, tween, Node, UIOpacity, assetManager, SpriteFrame, isValid } from 'cc';
import { PublicDefine } from '../Model/PublicDefine';
import { GlobalUserItem } from '../Model/GlobalUserItem';
import { ExternalFun } from '../External/ExternalFun';
const { ccclass, property } = _decorator;

@ccclass('ToastLayer')
export class ToastLayer extends Component {
   @property(Label)
   txtTips: Label | null = null;

   @property(Sprite)
   sp_bg: Sprite | null = null;

   onLoad() {
      // director.addPersistRootNode(this.node);
      this.node.active = false;
      // let spT = assetManager.resources.get("toastla/ouboskche", SpriteFrame)
      // if (spT)
      //    this.sp_bg.spriteFrame = spT;
   }
   start() {
      log("ToastLayer start");
      //     //屏幕适配
      //   //   this.onSizeChanged(null);
      //   cc.Canvas.instance.node.on(cc.Node.EventType.SIZE_CHANGED, this.onSizeChanged, this);
   }
   //  //总的屏幕适配方法，对游戏场景及所有打开的窗口进行缩放
   private onSizeChanged(e: Event): void {
      // cc.log("屏幕大小改变，进行适配");

      // var dht: number = cc.Canvas.instance.designResolution.height;
      // var ht: number = cc.winSize.height;
      // var scale = 1;
      //     // cc.log(ht, dht)
      // var shdow = this.node.getChildByName("layout").getComponent(cc.Layout);
      // if (ht < dht) {//实际屏幕偏扁时进行缩放
      // scale = Math.floor(ht / dht * 10) / 10;
      // shdow.node.scale = Math.ceil(dht / ht * 10) / 10 *2;
      // }
      // else{

      // shdow.node.scaleY = ht / dht;
      // }
      // this.node.y = ht / 2;
      // this.node.scale = scale;


   }
   _onSceneLaunched() {

   }
   showToast(time: number, tips: string, color: Color | null = null) {
      log("showToast");
      //         //先停止动画
      // this.node.stopAllActions();
      tween(this.node).stop()
      //         //this.sp_bg.node.opacity = 255;
      this.txtTips.string = tips;
      //         //动画
      // let isVVa = isValid(this.sp_bg.spriteFrame, true)
      this.node.active = true;
      // var self = this;

      tween(this.node)
         .delay(time)
         .call(() => {
            this.node.active = false
         })
         .start()

      // this.node.runAction(cc.sequence(cc.delayTime(time), callFunc(function()
      // {
      //    log("toast end!")
      //    self.node.active = false;
      // })));
      // this.txtTips.node.parent.scaleY=0;
      // this.txtTips.node.parent.runAction(cc.sequence(cc.scaleTo(0.5,1,1),cc.callFunc(function()
      // {

      // })));
      this.txtTips.node.parent.getComponent(UIOpacity).opacity = 0;
      tween(this.txtTips.node.parent.getComponent(UIOpacity))
         .to(.5, { opacity: 255 })
         .call(() => {
         })
         .start()
      // this.txtTips.node.parent.runAction(cc.sequence(cc.fadeIn(0.5),callFunc(function()
      // {

      // })));


   }
   hide(): void {
      // this.txtTips.node.stopAllActions();
      tween(this.txtTips.node).stop()
      tween(this.node).stop()
      // this.node.stopAllActions();
      this.node.active = false;
   }
}
