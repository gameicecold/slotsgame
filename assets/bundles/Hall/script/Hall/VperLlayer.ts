import { _decorator, Component, Button, Node, Sprite, Label, log, assetManager, UITransform } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { HallDataMgr } from "../External/HallDataMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('VperLlayer')
export class VperLlayer extends Component {
    @property(Button)
    ejclose: Button | null = null;
    @property(Button)
    ejcloseLy2: Button | null = null;
    @property(Button)
    bregain: Button | null = null;
    @property(Button)
    lefeekb: Button | null = null;
    @property(Button)
    righeb: Button | null = null;
   // @property(cc.ProgressBar)
   // rilsdbar: cc.ProgressBar = null;
    @property(Node)
    vmskpro: Node | null = null;
    
    @property(Sprite)
    citp1: Sprite | null = null;
    @property(Sprite)
    citp2: Sprite | null = null;
    @property(Label)
    rateslab: Label | null = null;
    @property(Label)
    subKGD: Label | null = null;
   // LIFE-CYCLE CALLBACKS:
   // onLoad () {}
    start () {
        this.ejclose.node.on(Node.EventType.TOUCH_END, this.closeIRg, this);
        this.ejcloseLy2.node.on(Node.EventType.TOUCH_END, this.closeIRg, this);

        this.bregain.node.on(Node.EventType.TOUCH_END, this.ongainet, this);
        this.lefeekb.node.on(Node.EventType.TOUCH_END, this.ongLef, this);
        this.righeb.node.on(Node.EventType.TOUCH_END, this.ongRig, this);

        ExternalFun.getEventCenter().on("MSG_VPCONF_RESULT",this.VplayerReResult,this);
        this._nextlevle = HallDataMgr.getInstance().vpconfig.CurrentVipLevel+1;
        if(HallDataMgr.getInstance().vpconfig){
            this.createklavp();
        }
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
    closeIRg(){
        this.node.removeFromParent();
    }
    ongainet(){
        ExternalFun.getEventCenter().emit("addCashLayer");
    }
    ongLef(){
        var curnum = HallDataMgr.getInstance().vpconfig.CurrentVipLevel
        if(this._nextlevle<=1||this._nextlevle<=curnum+1)return;
        this._nextlevle--;
        this.cinitRate(this._nextlevle);
    }
    ongRig(){
        var lenght = HallDataMgr.getInstance().vplevleConfigList.length;
        if(this._nextlevle>=lenght)return;
        this._nextlevle++;
        this.cinitRate(this._nextlevle);
    }
    VplayerReResult(){
        log("VplayerReResult:");
        this.createklavp();
    }
    private _nextlevle = 1;
    createklavp(){
        let vpconfig = HallDataMgr.getInstance().vpconfig;
        let CurrentVipLevel = vpconfig.CurrentVipLevel;
        let bundle = assetManager.getBundle('Hall');
        var namesl = "kshall/lvelvp/"+"masp"+CurrentVipLevel;
        var signdsprL = ExternalFun.getSingleSpriteFrame(namesl,bundle);
        this.citp1.spriteFrame = signdsprL;
        this.cinitRate(this._nextlevle);


    }
    cinitRate(nextlevle){
        let vpconfig = HallDataMgr.getInstance().vpconfig;
        let bundle = assetManager.getBundle('Hall');
        var rightnum = nextlevle;
        var namesr = "kshall/lvelvp/"+"masp"+rightnum;
        var signdsprR = ExternalFun.getSingleSpriteFrame(namesr,bundle);
        this.citp2.spriteFrame = signdsprR;

        var total:any = HallDataMgr.getInstance().getTotalExp(nextlevle);
        var curamount = vpconfig.AllPayAmount;
        let rate = (curamount)/total;
       // this.rilsdbar.progress = rate;
        var wid = this.vmskpro.children[0].getComponent(UITransform).width;
        this.vmskpro.getComponent(UITransform).width = wid*rate;

        this.rateslab.string = `${curamount}/${total}`;

        this.subKGD.string =  GlobalLanText.getStr("vperLlayer_string")+`${total-curamount}`
    }
    
   // update (dt) {}
}