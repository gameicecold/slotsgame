// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, instantiate, log, Node, Prefab } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import HallLeftActivityItem from "./HallLeftActivityItem";
import { GlobalLanText } from '../../../../Script/Lan/GlobalLanText';

@ccclass('HallLeftActivity')

export default class HallLeftActivity extends Component {

    @property(Node)
    actListContent: Node = null;

    @property(Prefab)
    prebArr:Prefab [] = []


    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    private m_NameArr = [
        "Bindphone", "LimitedTimeGiftActivity","BankruptcyActivity","LuckTurn", "firstRecharge",
    ]
    onLoad(){
       
    }
    start () {
        // let bdNode = instantiate(this.bindphonePre);
        // this.actListContent.addChild(bdNode)

        // let gnode = instantiate(this.GradationNode);
        // this.actListContent.addChild(gnode)

        // let lnode = instantiate(this.LuckTurn);
        // this.actListContent.addChild(lnode)
        this.actListContent.removeAllChildren()
        this.initPrebBtn()
        ExternalFun.getEventCenter().on("MSG_GET_ACTVITY_CONFIG_UPDATE", this.updateAct, this)
    }

    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
   
    updateAct(){
        for (let index = 0; index < this.actListContent.children.length; index++) {
            const element = this.actListContent.children[index];
            if(element["btnkey"] == "Bindphone"){
                element.active = !GlobalUserItem.isBdPhone;
            }else if(element["btnkey"] == "LuckTurn"){
                element.active = GlobalUserItem.isShowLuckTun;
            }else if(element["btnkey"] == "BankruptcyActivity"){
                element.active = GlobalUserItem.isBankruptcy;
                if(GlobalUserItem.isBankruptcy){
                    element.getComponent(HallLeftActivityItem).showBankruptLeftTime(GlobalUserItem.m_BankruptcyActData.lessTime)
                }
            }else if(element["btnkey"] == "LimitedTimeGiftActivity"){
                element.active = GlobalUserItem.isLimitedTimeGift;
                if(GlobalUserItem.isLimitedTimeGift){
                    element.getComponent(HallLeftActivityItem).showLimitedGaifLeftTime(GlobalUserItem.m_LimitedGifgActData.lessTime)
                }
            }
        }
    }

    initPrebBtn(){
        for (let index = 0; index < this.prebArr.length; index++) {
            let tNode = instantiate(this.prebArr[index])
            tNode["btnkey"] = this.m_NameArr[index]
            tNode.getComponent(HallLeftActivityItem).setNumText(GlobalUserItem.bindphonereward)
            tNode.on(Node.EventType.TOUCH_END, this.btnCallback, this);
            this.actListContent.addChild(tNode)
            //资源
            if(GlobalLanText.getLoadRemoteSwitch()){
                tNode.getComponent(HallLeftActivityItem).setSpSk(this.m_NameArr[index])
            }
            tNode.active = false
        }
    }
    btnCallback(event){
        let tNode = event.target
        if(!tNode){
            log("[tangligen] not found Node btnCallback")
            return
        }
        // todo
        log("[tangligen] btnCallback click it", tNode["btnkey"])
        let nKey = tNode["btnkey"]
        if(nKey == "LuckTurn"){
            ExternalFun.getEventCenter().emit("Show_addTurntable")
        }else if(nKey == "firstRecharge"){
            // 首充
            ExternalFun.getEventCenter().emit("OPEN_FIRST_CHARGE")
        }else if(nKey == "Bindphone"){
            // bdphone
            ExternalFun.getEventCenter().emit("OPEN_BDPHONE_LAYER")
        }else if(nKey == "BankruptcyActivity"){
            //破产活动
            ExternalFun.getEventCenter().emit("OPEN_BANKRUPTCY_ACTIVITY")
        }else if(nKey == "LimitedTimeGiftActivity"){
            //限时活动
            ExternalFun.getEventCenter().emit("OPEN_LIMITED_GIFT")
        }

    }
    // update (dt) {}
}
