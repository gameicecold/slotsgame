// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label, Node, Sprite } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('Withdrawtip')
export default class withdrawtip extends Component {
    @property(Label)
    wipLb1: Label | null = null;
    @property(Label)
    wipLb2: Label | null = null;
    @property(Label)
    wipLb3: Label | null = null;
    @property(Label)
    wiplbmd: Label | null = null;
    @property(Node)
    close_btn: Node | null = null;
    @property(Node)
    ok_btn: Node | null = null;
    @property(Node)
    cancel_btn: Node | null = null;
    @property(Label)
    wiplbper: Label | null = null;
    @property(Label)
    lbReceAmount: Label | null = null;
   // LIFE-CYCLE CALLBACKS:
    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }
    start () {
        this.close_btn.on(Node.EventType.TOUCH_END, this.onBtnClick, this);
        this.ok_btn.on(Node.EventType.TOUCH_END, this.onBtnClick, this);
        this.cancel_btn.on(Node.EventType.TOUCH_END, this.onBtnClick, this);
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
    initRemote(){
        ExternalFun.delayDisplayWindow(this.node,"withdrawtip")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_newwith = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/newwith/"
        //背景
        let url_0 = url_commonnew + "common_bg_2.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0,this.node.getChildByName("common_bg_2").getComponent(Sprite))
         //
        let url_1 = url_commonnew + "tips.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.node.getChildByName("tips").getComponent(Sprite))
        //
        let url_2 = url_commonnew + "btn_cancel.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.cancel_btn.getComponent(Sprite))
    }
    onBtnClick(event){
        let tg = event.target;
        if(tg == this.close_btn){
            AudioPlay.getInstance().playWindowSound(0);
            this.node.active = false;
        }else if(tg == this.ok_btn){
            this.startwithdrawback()
        }else if(tg == this.cancel_btn){
            AudioPlay.getInstance().playWindowSound(0);
            this.node.active = false;
        }
    }
//    // update (dt) {}
    updateLbShow(amount,handfree, allamount){
        this.wipLb1.string = amount + ""
        this.wipLb2.string = handfree + ""
        this.wipLb3.string = allamount + ""
        this.wiplbmd.string = amount + "";
    }
    updateRateNum(num1, num2 = ""){
        this.lbReceAmount.string = GlobalLanText.getStr("withdrawtip_uiStr1")
        let str =GlobalLanText.getStr("withdrawtip_string1")+ `${num1}%`+ GlobalLanText.getStr("withdrawtip_string2")
        if(num2 != ""){
            str = GlobalLanText.getStr("withdrawtip_string1")+`${num1}% ${num2}%`+ GlobalLanText.getStr("withdrawtip_string3")
            this.wiplbper.node.getChildByName("fenxiang").active = true;
        }else{
            this.wiplbper.node.getChildByName("fenxiang").active = false;
        }
        this.wiplbper.string = str
    }
    startwithdrawback(){
        ExternalFun.getEventCenter().emit("WITH_DRAW_BACK_OK")
    }
}