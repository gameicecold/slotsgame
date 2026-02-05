import { _decorator, Component } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('ServiceLayerNew')
export class ServiceLayer extends Component {
   
   // LIFE-CYCLE CALLBACKS:
   // onLoad () {}
    start () {
        GlobalUserItem.TDOnEvent("service_open");

    }
    copyWhatsApp(){
        AudioPlay.getInstance().playWindowSound(1);

        MultiPlatform.getInstance().copyToClipboard("917795091824");
        GlobalUserItem.TDOnEvent("service_clici_copywhatsapp");
        ExternalFun.getToastLayer().showToast(2,  GlobalLanText.getStr("serviceLayerNew_str1"));
    }
    copyEmail(){
        AudioPlay.getInstance().playWindowSound(1);

        MultiPlatform.getInstance().copyToClipboard("service@skycraft.in");
        GlobalUserItem.TDOnEvent("service_click_copyemail");
        ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("serviceLayerNew_str1"));
    }
    chatNow(){
        AudioPlay.getInstance().playWindowSound(1);

        GlobalUserItem.TDOnEvent("service_click_online");

        if(GlobalUserItem.kefuType == 1){
            MultiPlatform.getInstance().onCustomZendesk("");
        }else{
            MultiPlatform.getInstance().onCustomWhatsApp();
        }
    }
    btnClose(){
        AudioPlay.getInstance().playWindowSound(0);

        this.node.removeFromParent();
    }
   
   // update (dt) {}
}
