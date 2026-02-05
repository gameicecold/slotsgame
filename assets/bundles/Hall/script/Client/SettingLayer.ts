import { _decorator, Component, Button, Toggle, Label, log, Layout, director, NodeEventType } from 'cc';
const { ccclass, property } = _decorator;

import { BaseFrame } from "../../../../Script/BaseFrame";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { WindowAction, TYPE_WINDOW_ACTION } from "../../../../Script/External/WindowAction";
import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import { PlazaLayer } from "./PlazaLayer";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import { TOGGLE } from '../../../../../extensions/plugin-import-2x/creator/components/Toggle';

@ccclass('SettingLayer')
export class SettingLayer extends Component {
   @property(Button)
   btn_logonOut: Button = null;

   @property(Button)
   btn_close: Button = null;

   @property(Toggle)
   toggleSound: Toggle = null;//音效
   @property(Toggle)
   toggleVib: Toggle = null;//背景音乐

   @property(Label)
   lab_version: Label = null;

   private listBgPath = ["Client/plaza/plaza_bg1.png", "Client/plaza/plaza_bg2.png"];
   private maskWidth: number = 0;//两个共用一个
   onLoad() {
      log("set_open",ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID))

      if(GlobalUserItem.SCENE_TAG != PublicDefine.SCENE_TAG_GAME){
         this.btn_logonOut.node.active = true;
      }else{
         this.btn_logonOut.node.active = false;
      }
      if(GlobalUserItem.bSoundAble){
         this.toggleSound.isChecked = true 
      }else{
         this.toggleSound.isChecked = false
      }
      var back = this.toggleSound.node.getChildByName("Background");
      back.active = !this.toggleSound.isChecked;
      if(GlobalUserItem.bEffectAble){
         this.toggleVib.isChecked = true
      }else{
         this.toggleVib.isChecked = false
      }
      var back2 = this.toggleVib.node.getChildByName("Background");
      back2.active = !this.toggleVib.isChecked;
      
      //AudioPlay.getInstance().playMusic("Client/plaza/backgroud01");

      //修改按钮纹理
      //this.updateBtnState(GlobalUserItem.bEffectAble || GlobalUserItem.bSoundAble)


   }

   start() {
      log("ShareLayer start"); 
      this.btn_logonOut.node.on(NodeEventType.TOUCH_END, this.btnCallback, this);
      this.btn_close.node.on(NodeEventType.TOUCH_END, this.btnCallback, this);
      // if(this.btn_removeUpdate)this.btn_removeUpdate.node.on(NodeEventType.TOUCH_END, this.btnCallback, this);

      var shdow = this.node.getChildByName("layout").getComponent(Layout);
      shdow.node.on(NodeEventType.TOUCH_END, this.btnCallback, this);

      var nodeAction = this.node.getChildByName("content");
      WindowAction.getInstance().playAction(nodeAction,TYPE_WINDOW_ACTION.WINACTION_SCALE);
      this.lab_version.string = GlobalLanText.getStr("settingLayer_string1") + PublicDefine.Version;
   }

   btnCallback(event) {
      var button = event.target;

      if ((button == this.btn_logonOut.node)) {

         AudioPlay.getInstance().playWindowSound(1);

         GlobalUserItem.TDOnEvent("set_loginout_clicks");
         var nodePlaza = this.node.getParent();
         GlobalUserItem.TDOnEvent("hall_stay_time",GlobalUserItem.nowScene,ExternalFun.CalculationStayTime(nodePlaza.getComponent(PlazaLayer).stay_time))
         GlobalUserItem.resttData();
         BaseFrame.getInstance().CloseSocket();
  
         director.loadScene("LogonLayer");
      }
      else if ((button == this.btn_close.node)) {
         AudioPlay.getInstance().playWindowSound(0);
         this.node.removeFromParent();
      }
      else if ((button.name == "layout")) {
         // AudioPlay.getInstance().playWindowSound(0);
         // this.node.removeFromParent();
      }
   }

   updateBtnState(isEnable: boolean) {
      // if (isEnable) {
      //    //修改按钮纹理
      //    this.btn_slience.pressedSprite = resources.get("Client/plaza/option_switch_open_0.png", SpriteFrame);

      //    var spFrame = resources.get("Client/plaza/option_switch_close_0.png", SpriteFrame);
      //    this.btn_slience.normalSprite = spFrame;
      //    this.btn_slience.hoverSprite = spFrame;

      // }
      // else {
      //    //修改按钮纹理
      //    var spFrame = resources.get("Client/plaza/option_switch_open_0.png", SpriteFrame);
      //    this.btn_slience.normalSprite = spFrame;
      //    this.btn_slience.hoverSprite = spFrame;

      //    this.btn_slience.pressedSprite = resources.get("Client/plaza/option_switch_close_0.png", SpriteFrame);
      // }
   }

   //背景切换事件
   bgCallback(event) {
      
   }

   //music
   onToggleSound(event:Toggle){
      AudioPlay.getInstance().playWindowSound(1);
      log("===onToggleSound");
      var isChecked = event.isChecked;
      var back = event.node.getChildByName("Background");
      back.active = !isChecked;
      
      GlobalUserItem.bSoundAble = isChecked;
      if (isChecked) {
         GlobalUserItem.TDOnEvent("set_sound_on","scene",ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID));
      } else{
         GlobalUserItem.TDOnEvent("set_sound_off","scene",ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID));
      }
      
      AudioPlay.getInstance().setMusicEnable(isChecked);
   }
   //effect
   onToggleVib(event:Toggle){
      AudioPlay.getInstance().playWindowSound(1);

      log("===onToggleVib");
      var isChecked = event.isChecked;
      var back = event.node.getChildByName("Background");
      back.active = !isChecked;
      GlobalUserItem.bEffectAble = isChecked;
      if (isChecked) {
         GlobalUserItem.TDOnEvent("set_music_on","scene",ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID));
      } else{
         GlobalUserItem.TDOnEvent("set_music_off","scene",ExternalFun.GetGameName(GameFrameEngine.getInstance()._kindID));
      }
      AudioPlay.getInstance().setEffectEnable(isChecked);

      //sys.localStorage.setItem('bVibration', 1);
      
   }
}
