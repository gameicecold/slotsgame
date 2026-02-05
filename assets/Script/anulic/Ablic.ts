/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Component, Label, _decorator,Node, UITransform, v3, Sprite } from "cc";
import { GlobalUserItem } from "../Model/GlobalUserItem";
import { GlobalLanText } from "../Lan/GlobalLanText";
import { ExternalFun } from "../External/ExternalFun";

const {ccclass, property} = _decorator;

@ccclass
export class Ablic extends Component {

    @property(Label)
    lerdec: Label = null;
    _sureAction:any = null;
    _cancelAction:any = null;
    
    @property(Node)
    imgbg: Node = null;
    @property(Node)
    imgTitle: Node = null;

    @property(Node)
    oksureb: Node = null;
    @property(Node)
    qxcanb: Node = null;


    private parentNode = null;

    // LIFE-CYCLE CALLBACKS:

    onLoad () {
        //game.addPersistRootNode(this.node);
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        this.node.active = false;
    }

    start () {

    }
    initRemote(){
         let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"

         let url_0 = url_commonnew + "common_bg_3.png" 
         ExternalFun.getInstance().loadRemoteSpriteFrame1(url_0,this.imgbg.getComponent(Sprite))

         let url_1 = url_commonnew + "tips.png" 
         ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.imgTitle.getComponent(Sprite))

         let url_2 = url_commonnew + "btn_cancel.png" 
         ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.qxcanb.getChildByName("godenclosesml").getComponent(Sprite))
         
        // let url_newwith = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/newwith/"
    }
    // public showTipByBg(bgName,sureCb = null,btnNum,cancelCb = null){
    //     var spriteFrame = ExternalFun.getSingleSpriteFrame(bgName);
    //     this.icon.spriteFrame = spriteFrame;
    // }


    public showTip(text, sureCb = null, btnNum, cancelCb = null, isMovePos = true) {
        //this.node.parent = Canvas.instance.node;
        this.node.active = true;
        //this.commonTip.active = true;
        //this.propsTip.active = false;
        //this.node.setPosition(0, 0);
        //this.node.setScale(1, 1);
        this.lerdec.string = text;
        if (sureCb)
            this._sureAction = sureCb;
        if (cancelCb)
            this._cancelAction = cancelCb;
        if (btnNum == 2) {
            // this.oksureb.x = -175;
            // this.qxcanb.x = 175;
            // this.oksureb.active = true;
            // this.qxcanb.active = true;
            if(isMovePos)
            // this.oksureb.setPosition
            this.oksureb.position = v3(0,this.oksureb.position.y, this.oksureb.position.z);
            this.oksureb.active = true;
            this.qxcanb.active = true;
        } else {
            if(isMovePos)
            this.oksureb.position = v3(0,this.oksureb.position.y, this.oksureb.position.z);
            this.oksureb.active = true;
            this.qxcanb.active = false;
        }
        //this._repeat = repeat;
        //this.node.zIndex = Canvas.instance.node.childrenCount;
    }
    private _ishideSure = true;
    public showDoubleBut(text, sureCb = null, btnNum, cancelCb = null, ishideSure = true) {
        this._ishideSure = ishideSure;
        this.node.active = true;
        GlobalUserItem.TDOnEvent("coins_lack_open");

        this.lerdec.string = text;
        if (sureCb)
            this._sureAction = sureCb;
        if (cancelCb)
            this._cancelAction = cancelCb;
    }
    public showGX(text, sureCb = null, btnNum, cancelCb = null, isMovePos = true) {

        this.parentNode = "repair"
        GlobalUserItem.TDOnEvent("login_repair_open")
        this.node.active = true;
        this.lerdec.string = text;
        if (sureCb)
            this._sureAction = sureCb;
        if (cancelCb)
            this._cancelAction = cancelCb;
    }

    onDisable() {
        this._sureAction = null;
        this._cancelAction = null;
    }

    sureClick() {
        // GlobalUserItem.TDOnEvent("recharge_open","type","withoutMoney");
        // GlobalUserItem.TDOnEvent("coins_lack_recharge");
        // AudioPlay.getInstance().playWindowSound(2);
        this.parentNode = null;
        if (this._sureAction)
            this._sureAction();

        if(this._ishideSure){
            this.hidTip();
        }
    }

    cancelClick() {
        // AudioPlay.getInstance().playWindowSound(0);
        this._ishideSure = true;
        if (this._cancelAction)
            this._cancelAction();
        this.hidTip();
    }
    hidTip() {
        this.node.active = false;
    }

}
