// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, assetManager, Component, instantiate, Label, log, Node, Sprite, v3 } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { HUITYPE, PersistRootMgr } from "../public/PersistRootMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('HallGetCash')

export default class HallGetCash extends Component {

    // cash arrived node
    @property(Node)
    cash_bg: Node = null;

    @property(Label)
    cash_text: Label = null;

    @property(Node)
    cash_ok:Node = null;

    @property(Node)
    cash_close:Node = null;

    @property(Node)
    panelArr:Node[] = [];

    // get_award
    @property(Node)
    get_award_bg:Node = null;

    @property(Node)
    get_award_recive:Node = null;

    @property(Node)
    get_award_icon:Node = null;

    @property(Node)
    get_award_lb:Node = null;

    @property(Label)
    tip_lb:Node = null;

    // 支持显示多个奖励
    @property(Node)
    singAward:Node = null;

    @property(Node)
    multAwardLayer:Node = null;

    // LIFE-CYCLE CALLBACKS:

    start () {
        log("HallGetCash [start]")
    }

    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        log("HallGetCash [onLoad]")
        // default one
        this.singAward.active = true;
        this.multAwardLayer.active = false;

        this.tip_lb.active = false;
        this.cash_ok.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.cash_close.on(Node.EventType.TOUCH_END, this.btnCallback, this);

        this.get_award_recive.on(Node.EventType.TOUCH_END, this.btnCallback, this);
    }

    initRemote(){  
        //ExternalFun.delayDisplayWindow(this.node)
        let url_prizeaward = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/prizeaward/"
        let url_1 = url_prizeaward + "CashArrived_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.cash_bg.getComponent(Sprite)) 
        //
        let url_2 = url_prizeaward + "oneResultBg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.get_award_bg.getComponent(Sprite))
        //
        let url_3 = url_prizeaward + "receve.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.get_award_recive.getComponent(Sprite))

        // let url_daygoldicon = GlobalLanText.lanDownLoadUrl + "hall/images/gdHall/daygoldicon/"
        // let url_4 = url_daygoldicon + "icon_04.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.get_award_icon.getComponent(Sprite))
    }

    setCashNum(num = 50){
        this.cash_text.string = GlobalUserItem.getCurrentTagStr() + num + "";
    }

    set_getAwardNum(num = 0){
        this.get_award_lb.getComponent(Label).string = ExternalFun.formatNumber(Number(num)) + ""
    }
    btnCallback(event){
        let tg = event.target
        if(tg == this.cash_close){
            AudioPlay.getInstance().playWindowSound(0);
            PersistRootMgr.getInstance().removeLayer(HUITYPE.GET_CASH)

        }else if (tg == this.cash_ok){
            ExternalFun.getEventCenter().emit("RELOAD_GOLD")
            // this.node.removeFromParent()
            PersistRootMgr.getInstance().removeLayer(HUITYPE.GET_CASH)
        }else if(tg == this.get_award_recive){
            // update gold
            ExternalFun.getEventCenter().emit("RELOAD_GOLD")
            ExternalFun.getEventCenter().emit("HALL_GET_CASH_RECEIVE_AWARD")
            PersistRootMgr.getInstance().removeLayer(HUITYPE.GET_CASH)
        }
    }
    showLayerType(dtype = 0){
        for (let index = 0; index < this.panelArr.length; index++) {
            this.panelArr[index].active = false
        }
        // todo
        this.panelArr[dtype].active = true;

        // if(dtype == 0){
        //     this.cash_panel.active = true;
        // }
    }

    showTextTip(text){
        this.tip_lb.active = true;
        this.tip_lb.getComponent(Label).string = text + ""
    }

    // update (dt) {}
    // use this func show multAward only use in vip
    showMultAward(info, headInfo){
        // type num
        log("HallGetCash [showMultAward] info", info)
        log("HallGetCash [showMultAward] headInfo", headInfo)
        this.multAwardLayer.active = true;
        this.singAward.active = false;
        let mulNum = info.gold.length
        if(headInfo.isLevelUp){
            mulNum = mulNum + 1
        }
        for (let index = 0; index < mulNum; index++) {
            let awardNode = instantiate(this.singAward);
            awardNode.active = true;
            awardNode.setPosition(v3(0))
            this.multAwardLayer.addChild(awardNode)
            if(headInfo.isLevelUp){
                // last headframe
                if(index == mulNum - 1){
                    let str = `head_frame_${headInfo.level}`
                    let spNode:Sprite = awardNode.getChildByName("icon_award").getComponent(Sprite)
                    spNode.spriteFrame = ExternalFun.getAtlasSpriteFrame(GlobalLanText.getLoadDir() + "/headframe/headvipframe1",str, assetManager.getBundle('Hall'));
                    // spNode.spriteFrame = ExternalFun.getSpriteCache("Hall_vipHeadFrame").getSpriteFrame(str)
                    awardNode.getChildByName("lb").getComponent(Label).string = GlobalLanText.getStr("hallGetCash_string1")
                    awardNode.getChildByName("lb").getComponent(Label).fontSize = 13;
                    awardNode.getChildByName("icon_award").setScale(.55,.55,.55);
                    continue
                }
            }
            awardNode.getChildByName("lb").getComponent(Label).string = "" + ExternalFun.formatNumber(Number(info.gold[index])) 
        }
    }

}
