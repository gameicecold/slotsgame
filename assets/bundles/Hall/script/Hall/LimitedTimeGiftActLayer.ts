// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label, Sprite, Node, tween, log, Tween, Button } from 'cc';
const { ccclass, property } = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import GameTool from "../../../../Script/Game/GameTool";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('LimitedTimeGiftActLayer')
export default class LimitedTimeGiftActLayer extends Component {
  
    @property(Node)
    m_rootNode: Node | null = null;
    @property(Node)
    img_bg: Node | null = null;
    @property(Node)
    close_btn: Node | null = null;
    @property(Label)
    time_lb: Label | null = null;
    @property(Node)
    buy_btnArr : Node [] = []
    @property(Label)
    baifenbi_lb: Label  [] = []
    @property(Label)
    total_lb: Label  [] = []
    @property(Label)
    base_lb: Label  [] = []
    @property(Label)
    bonus_lb: Label  [] = []


    private m_infoData = null;
    // LIFE-CYCLE CALLBACKS:
    onLoad () {
        if (GlobalLanText.getLoadRemoteSwitch()) {
            this.initRemote()
        }
        this.initLanguage()
    }
    
    start() {
        this.m_rootNode.active = false;
        this.reqLimitedTimetActData()
        // this.m_infoData = {}
        // this.m_infoData.switch = true
        // this.m_infoData.flashSaleRecordDTOS[0] = {}
        // this.m_infoData.flashSaleRecordDTOS[0].flashSaleRecordId = 1
        // this.m_infoData.flashSaleRecordDTOS[0].giftAmount = 10000
        // this.m_infoData.flashSaleRecordDTOS[0].giftRatio = 50
        // this.m_infoData.flashSaleRecordDTOS[0].giveAmount = 5000
        // this.m_infoData.flashSaleRecordDTOS[0].lessTime = 374804
        // this.m_infoData.flashSaleRecordDTOS[0].status = 0
        // this.m_infoData.flashSaleRecordDTOS[1] = {}
        // this.m_infoData.flashSaleRecordDTOS[1].flashSaleRecordId = 2
        // this.m_infoData.flashSaleRecordDTOS[1].giftAmount = 20000
        // this.m_infoData.flashSaleRecordDTOS[1].giftRatio = 25
        // this.m_infoData.flashSaleRecordDTOS[1].giveAmount = 5000
        // this.m_infoData.flashSaleRecordDTOS[1].lessTime = 374804
        // this.m_infoData.flashSaleRecordDTOS[1].status = 0
        // this.m_infoData.flashSaleRecordDTOS[2] = {}
        // this.m_infoData.flashSaleRecordDTOS[2].flashSaleRecordId = 3
        // this.m_infoData.flashSaleRecordDTOS[2].giftAmount = 40000
        // this.m_infoData.flashSaleRecordDTOS[2].giftRatio = 13
        // this.m_infoData.flashSaleRecordDTOS[2].giveAmount = 5000
        // this.m_infoData.flashSaleRecordDTOS[2].lessTime = 374804
        // this.m_infoData.flashSaleRecordDTOS[2].status = 0
        //this.initInfo(this.m_infoData)
        this.close_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.buy_btnArr.forEach((element,index)=>{
            element.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        })
    }
    protected onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
    initLanguage() {
        //
    }
    initRemote() {
        let url_limitedTimeGiftActivity = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/limitedTimeGiftActivity/"
        let url_1 = url_limitedTimeGiftActivity + "bg_img.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, this.img_bg.getComponent(Sprite))  
        //
        this.buy_btnArr.forEach((element ,index)=>{
            let url_1 = url_limitedTimeGiftActivity + "pay_img.png"
            ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, element.getChildByName("pay_img").getComponent(Sprite))  
        })
    }

    reqLimitedTimetActData() {
        let param = "userId=" + GlobalUserItem.dwUserID   
        SceneManager.getInstance().showWaitLayer()
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/flashSale", param, (err, info) => {
            SceneManager.getInstance().hideWaitLayer()
            try {
                if (!err && info) {
                    if (info["code"] == 200) {
                        this.m_infoData = info["data"]
                        GlobalUserItem.m_LimitedGifgActData = this.m_infoData
                        GlobalUserItem.isLimitedTimeGift = this.m_infoData.switch
                        if(this.m_infoData.switch){
                            this.m_rootNode.active = true;
                            this.initInfo(info["data"])
                            log("[reqLimitedTimetActData] m_infoData", this.m_infoData)
                        }else{
                            ExternalFun.getEventCenter().emit("MSG_GET_ACTVITY_CONFIG_UPDATE")
                            this.node.removeFromParent();
                            return
                        }
                    } else {
                        ExternalFun.getToastLayer().showToast(1.5, info["msg"]);
                        this.node.removeFromParent();
                    }
                } else {
                    this.node.removeFromParent();
                    log("[reqLimitedTimetActData] not data check it")
                }
            } catch (error) {
                this.node.removeFromParent();
                log("[reqLimitedTimetActData] error info", error)
            }
        })
    }
    btnCallback(event) {
        let tag = event.target;
        if (tag == this.close_btn) {
            Tween.stopAllByTarget(this.time_lb.node)
            AudioPlay.getInstance().playWindowSound(0);
            ExternalFun.getEventCenter().emit("CLOSE_POP_SHOW_OTHER")
            this.node.removeFromParent();
        }else if(tag.name == "buy_btn_1"){
            if(this.m_infoData.flashSaleRecordDTOS[0].status == 1){
              //  ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("LimitedTimeGiftActLayer_str1")); 
                return
            }
            this.pollingPay(0)    
        }else if(tag.name == "buy_btn_2"){
            if(this.m_infoData.flashSaleRecordDTOS[1].status == 1){
              //  ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("LimitedTimeGiftActLayer_str1")); 
                return
            }
            this.pollingPay(1)    
        }else if(tag.name == "buy_btn_3"){
            if(this.m_infoData.flashSaleRecordDTOS[2].status == 1){
              //  ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("LimitedTimeGiftActLayer_str1")); 
                return
            }
            this.pollingPay(2)    
        }
    }
    initInfo(info) {
        if (!info) {
            log("[reqLimitedTimetActData] not get info check it")
            return;
        }
        this.buy_btnArr.forEach((element,index)=>{
            element.getChildByName("lb_buy_1").getComponent(Label).string = GlobalLanText.getStr("public_coin_str1")+ExternalFun.formatNumber(Number(info.flashSaleRecordDTOS[index].giftAmount))
            element.getChildByName("lb_buy_2").getComponent(Label).string = GlobalLanText.getStr("public_coin_str1")+ExternalFun.formatNumber(Number( info.flashSaleRecordDTOS[index].giftAmount))
            element.getChildByName("lb_buy_1").active = info.flashSaleRecordDTOS[index].status == 0 ? true : false
            element.getChildByName("lb_buy_2").active = info.flashSaleRecordDTOS[index].status == 0 ? false : true
            element.getChildByName("btn_buy_1").active = info.flashSaleRecordDTOS[index].status == 0 ? false : true
        })

        this.baifenbi_lb.forEach((element,index)=>{
            element.string = ""+info.flashSaleRecordDTOS[index].giftRatio+"%"
        })
        this.base_lb.forEach((element,index)=>{
            element.string = ""+ GlobalLanText.getStr("public_coin_str1")+ ExternalFun.formatNumber(Number(info.flashSaleRecordDTOS[index].giftAmount)) 
        })
        this.bonus_lb.forEach((element,index)=>{
            element.string = ""+ GlobalLanText.getStr("public_coin_str1")+ ExternalFun.formatNumber(Number(info.flashSaleRecordDTOS[index].giveAmount))
        })
        this.total_lb.forEach((element,index)=>{
            let allAmount = (info.flashSaleRecordDTOS[index].giftAmount)+ (info.flashSaleRecordDTOS[index].giveAmount)
            log("此物有毒 AAAaaaaa= "+Number(info.flashSaleRecordDTOS[index].giftAmount))
            log("此物有毒 BBBbbbbb= "+Number(info.flashSaleRecordDTOS[index].giveAmount))
            log("此物有毒 CCCccccc="+allAmount)
            log("此物有毒 DDDdddd = "+ExternalFun.formatNumber((allAmount)))
            element.string = ""+GlobalLanText.getStr("public_coin_str1")+ ExternalFun.formatNumber((allAmount))
        })
        this.showCountTime(info.lessTime, true)
    }
    private downTime = 0;
    showCountTime(countTime = null, st = false) {
        Tween.stopAllByTarget(this.time_lb.node)
        if (countTime == null || countTime <= 0 || st == false) {
            this.time_lb.node.active = false
            return
        }
        this.downTime = countTime
        let downTimeAni = tween()
            .call(() => {
                if (this && this.node) {
                    if (this.downTime > 0 && this.time_lb) {
                        let tempTime = GameTool.timeStampToClock(this.downTime);
                        let newTimeStr = tempTime.replace(/:/g,"@")
                        this.time_lb.string = newTimeStr
                        this.downTime -= 1;
                    } else {
                        GlobalUserItem.isLimitedTimeGift = false
                        Tween.stopAllByTarget(this.time_lb.node)
                        ExternalFun.getEventCenter().emit("MSG_GET_ACTVITY_CONFIG_UPDATE")
                        this.node.removeFromParent()
                        return;
                    }
                }
            })
            .delay(1)
        tween(this.time_lb.node).repeatForever(downTimeAni).start()
    }
    pollingPay(index) {
        if (!this.m_infoData) {
            log("[pollingPay] not found minfodata check it")
            return
        }
        //商城充值接口
        SceneManager.getInstance().showWaitLayer(10);
        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("appKey=" + MultiPlatform.getInstance().getAppKey_gust())
        params.push("amount=" + this.m_infoData.flashSaleRecordDTOS[index].giftAmount)
        params.push("goodsId=" + "")
        params.push("flashSaleRecordId=" + this.m_infoData.flashSaleRecordDTOS[index].flashSaleRecordId)

        HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain + "pay/order/0", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err && info){
                log("[payCash] info", info)
                if(info.msg == "SUCCESS"){
                    // sys.openURL(info.data.succeedUrl)
                    Tween.stopAllByTarget(this.time_lb.node)
                    MultiPlatform.getInstance().callPayUrl(info.data.succeedUrl)
                    this.node.removeFromParent();
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg);
                }
            }else{
                log("[payCash not found info]")
            }
        })
        //活动拉取充值接口
        // let params = []
        // params.push("userId=" + GlobalUserItem.dwUserID)
        // params.push("goodsId=" + this.m_infoData.BankruptcyGiftKitID)
        // params.push("key=" + GlobalUserItem.szDynamicPass)
        // params.push("price=" + this.m_infoData.giftAmount)
        // params.push("appKey=" + MultiPlatform.getInstance().getAppKey_gust())
        // params.push("deviceId=" + MultiPlatform.getInstance().getAndroidID())

        // let reqUrl = GlobalUserItem.sPayDomain + "rout/payuPayment"
        // // 模拟支付？？
        // if (PublicDefine.paysimulation) {
        //     reqUrl = GlobalUserItem.sPayDomain + PublicDefine.paysimulationaction;
        // }

        // HttpMgr.getInstance().sendRequest_fastGet(reqUrl, params.join("&"), (err, info) => {
        //     SceneManager.getInstance().hideWaitLayer();
        //     try {
        //         if (!err && info) {
        //             if (info.msg == "SUCCESS") {
        //                 // succeedUrl
        //                 log("[pollingPay]succeedUrl", info)
        //                 // sys.openURL(info.data.succeedUrl);
        //                 MultiPlatform.getInstance().callPayUrl(info.data.succeedUrl)
        //                 this.node.removeFromParent()
        //                 return;
        //             } else {
        //                 ExternalFun.getToastLayer().showToast(1.5, info.msg);
        //             }
        //         }
        //     } catch (error) {
        //         log("[pollingPay] req error")
        //     }
        // })
    }
    // update (dt) {}
}