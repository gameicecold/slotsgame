import { _decorator, Component, Label, Sprite, game, log, Event, Color, director, tween, Node, UIOpacity, assetManager, sp } from 'cc';

import { ExternalFun } from '../External/ExternalFun';
import { GlobalLanText } from '../Lan/GlobalLanText';
const {ccclass, property} = _decorator;


@ccclass('waitfe')
export class waitfe extends Component {
    @property(Node)
    skAni: Node | null = null;
    onLoad(){
      if(GlobalLanText.getLoadRemoteSwitch()){
         this.initRemoteAni()
      }
   }
   initRemoteAni(){
      let url_loading = GlobalLanText.lanDownLoadUrl + "loading"
      let Spk_1 = this.skAni.getComponent(sp.Skeleton)
      Spk_1.clearTrack(0);
      Spk_1.setToSetupPose();
      ExternalFun.getInstance().loadRemoteSkeleton(url_loading,"loading", Spk_1) 
   }
   start () 
   {
    
   }

   
}
