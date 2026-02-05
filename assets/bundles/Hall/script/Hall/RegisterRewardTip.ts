import { _decorator, Component, Label, sys } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";

@ccclass('RegisterRewardTip')
export class RegisterRewardTip extends Component {
    @property(Label)
    title: Label | null = null;
    @property(Label)
    content: Label | null = null;
    _sureAction:any = null;
    _cancelAction:any = null;
    @property(Label)
    lblranum: Label | null = null;
    
   // @property(Node)
   // sureNode: Node ;
   // @property(Node)
   // cancelNode: Node ;
    
   // LIFE-CYCLE CALLBACKS:
    onLoad () {
       //game.addPersistRootNode(this.node);
        this.node.active = false;
        var nodeAction = this.node.getChildByName("nodeAction");
        ExternalFun.openLayerAction2(nodeAction, null);

        var num = GlobalUserItem.regscore || 2000;
        this.lblranum.string = ""+num;
    }
    onEnable(){

    }
    start () {

    }
    public showTip(text, sureCb = null, cancelCb = null) {
        this.node.active = true;
        this.content.string = text;
        if (sureCb)
        this._sureAction = sureCb;
        if (cancelCb)
        this._cancelAction = cancelCb;
    }
    onDisable() {
       // this._sureAction = null;
       // this._cancelAction = null;
    }
    sureClick() {
        GlobalUserItem.TDOnEvent("guest_guide_login_click");
        if (this._sureAction)
        this._sureAction();
        this.hidTip();
    }
    sureFacebookClick() {
        if (sys.isNative) {
           //FB登陆
            GlobalUserItem.isGetAuth = true;
            //MultiPlatform.getInstance().FacebookLogin();
            MultiPlatform.getInstance().FBLogin_BigFun();
            this.hidTip();
        }
    }
    cancelClick() {
        if (this._cancelAction)
            this._cancelAction();
        AudioPlay.getInstance().playWindowSound(0);
        this.node.removeFromParent();
       //this.hidTip();
    }
    hidTip() {
        this.node.active = false;
    }
   // update (dt) {}
}
