// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label, log, Node, sp } from 'cc';
const {ccclass, property} = _decorator;

import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HUITYPE, PersistRootMgr } from "../public/PersistRootMgr";
import HallGetCash from "./HallGetCash";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('SignDailyAwardItem')
export default class SignDailyAwardItem extends Component {
    @property(Label)
    lbText: Label | null = null;
    @property(Node)
    boxAni: Node | null = null;
   // LIFE-CYCLE CALLBACKS:
    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }
    start () {
        this.node.getChildByName("day_bg").on(Node.EventType.TOUCH_END, this.btnCallback, this)
    }
    initRemote(){
        ExternalFun.delayDisplayWindow(this.node,"SignDailyAwardIten")
        if(GlobalLanText.getLoadRemoteSwitch()){
            let testAni = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/boxGifts"
            let testFileName ="gift37"
            let tNd = this.boxAni.getComponent(sp.Skeleton)
            ExternalFun.getInstance().loadRemoteSkeleton(testAni,testFileName, tNd) 
        }
    }
     
    private m_info = null;
    initInfo(info, whichDay, maxDays){
        this.m_info = info;
        this.node.getChildByName("dayIndex").getComponent(Label).string = info.days + GlobalLanText.getStr("signDailyAwardItem_string1")
        this.lbText.string = GlobalUserItem.getCurrentTagStr() + ExternalFun.formatNumber(Number(info.gold));

        switch (info.status) {
            case 1:
                // can get
                // this.boxAni.getComponent(sp.Skeleton).animation =  `gift0${whichDay + 1}_dh`

                this.boxAni.getComponent(sp.Skeleton).setAnimation(0, `gift0${whichDay + 1}_dh`, true)
                // this.boxAni.getComponent(sp.Skeleton).loop = true;
                break;
            case 2:
                this.boxAni.getComponent(sp.Skeleton).setAnimation(0, `gift0${whichDay + 1}_yinzhang`, false)
                break
            case 3:
                this.boxAni.getComponent(sp.Skeleton).setAnimation(0, `gift0${whichDay + 1}`, false)
                break
            default:
                break;
        }

        if(info.status == 3){
            if(maxDays >= info.days){
                this.boxAni.getComponent(sp.Skeleton).animation =  `gift0${whichDay + 1}_dh`
                    // can get award
                this.m_info.status = 1;
            }
        }
      
    }
    btnCallback(){
        if(!this.m_info){
            log("[not found data] m_info")
            return
        }
        log("[btnCallback] status", this.m_info.status)
        if(this.m_info.status == 1){
           // get award
            this.reqgetDailyAward()
        }
    }
   // update (dt) {}
    reqgetDailyAward(){

        SceneManager.getInstance().showWaitLayer(10)

        let param = []
        param.push("userId=" + GlobalUserItem.dwUserID)
        param.push("day=" + this.m_info.days)

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getCheckInCount",param.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer()

            log("[reqgetDailyAward] info", info)
            if(!err && info){
                if(info.code == 200){
                    let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
                    lp.getComponent(HallGetCash).set_getAwardNum(info.data.gold)
                    lp.getComponent(HallGetCash).showLayerType(1)
                    ExternalFun.getEventCenter().emit("SignLayer_update_init")
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }
        })
    }
}
