// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label, Sprite, Node, tween, log, Tween } from 'cc';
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
import { HUITYPE, PersistRootMgr } from "../public/PersistRootMgr";
@ccclass('BankruptcyActLayer')
export default class BankruptcyActLayer extends Component {
  
    @property(Node)
    img_bg: Node | null = null;

    @property(Node)
    close_btn: Node | null = null;
    @property(Node)
    buy_btn: Node | null = null;
 
    @property(Node)
    time_node: Node | null = null;
    @property(Label)
    time_lb: Label | null = null;

    @property(Label)
    buy_lb: Label | null = null;

    @property(Label)
    buy_old_lb: Label | null = null;

    @property(Label)
    baifenbi_lb: Label | null = null;

    @property(Label)
    giveAmount_lb: Label | null = null;

    @property(Label)
    oldGiftAmount_lb: Label | null = null;

    @property(Node)
    img_line: Node | null = null;

    @property(Node)
    m_rootNode: Node | null = null;
    // LIFE-CYCLE CALLBACKS:
    onLoad () {
        if (GlobalLanText.getLoadRemoteSwitch()) {
            this.initRemote()
        }
        this.initLanguage()
    }
    start() {
     
        this.m_rootNode.active = false;
        this.reqGetBankuptcyActData()

        this.close_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.buy_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
    }
    protected onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
    initLanguage() {
        //
    }
    initRemote() {
        let url_bankruptcyActivity = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/bankruptcyActivity/"
        let url_1 = url_bankruptcyActivity + "bg.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, this.img_bg.getComponent(Sprite))  
    }
    private m_infoData = null;
    reqGetBankuptcyActData() {
        let isInTheHall = false
        if(GlobalUserItem.SCENE_TAG != PublicDefine.SCENE_TAG_GAME){
            isInTheHall = true
        }
        let param = "userId=" + GlobalUserItem.dwUserID +"&isInTheHall="+isInTheHall //isInTheHall 
        SceneManager.getInstance().showWaitLayer()
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/dailyBankruptcyGiftKit", param, (err, info) => {
            SceneManager.getInstance().hideWaitLayer()
            try {
                if (!err && info) {
                    if (info["code"] == 200) {
                        this.m_infoData = info["data"]
                        //测试代码 假数据
					//   this.m_infoData.giftAmount = 1800000//礼包价格
					// 	this.m_infoData.giveAmount = 100000//赠送金额
					// 	this.m_infoData.BankruptcyGiftKitId = 99
					// 	this.m_infoData.lessTime = 232065
					// 	this.m_infoData.giftRatio = 300 //百分比
					// 	this.m_infoData.Switch = true

                        GlobalUserItem.m_BankruptcyActData = this.m_infoData
                        GlobalUserItem.isBankruptcy = this.m_infoData.Switch
                        GlobalUserItem.isBankruptcyPop = this.m_infoData.isPopUp;
                        if(this.m_infoData.Switch){
                            this.m_rootNode.active = true;
                            this.initInfo(info["data"])
                            log("[reqGetBankuptcyActData] m_infoData", this.m_infoData)
                        }else{
                            ExternalFun.getEventCenter().emit("MSG_GET_ACTVITY_CONFIG_UPDATE")
                            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("BankruptcyActLayer_str1"));
                            this.node.removeFromParent();
                            return
                        }
                    } else {
                        ExternalFun.getToastLayer().showToast(1.5, info["msg"]);
                        this.node.removeFromParent();
                    }
                } else {
                    this.node.removeFromParent();
                    log("[reqGetBankuptcyActData] not data check it")
                }
            } catch (error) {
                this.node.removeFromParent();
                log("[reqGetBankuptcyActData] error info", error)
            }
        })
    }
    private m_clickBuy = false;
    btnCallback(event) {
        let tag = event.target;
        if (tag == this.close_btn) {
            Tween.stopAllByTarget(this.time_node)
            if (this.m_clickBuy) {
                ExternalFun.getEventCenter().emit("REFRESHGOLD_EMAIL");
            }
            AudioPlay.getInstance().playWindowSound(0);
            this.node.removeFromParent();
        } else if (tag == this.buy_btn) {
            // this.m_clickBuy = true;
            // this.pollingPay()           
            this.checkShopModifyInfo()
        }
    }
    checkShopModifyInfo(){
        let self = this;
		let callBack = function (err, pInfo) {
			log("[addAddCashLayer]", pInfo)
			if (pInfo && pInfo.code == 200) {
				// 显示填写CPF
                if(pInfo.data.type == "false"){
                    if(GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME){
                        PersistRootMgr.getInstance().addLayer(HUITYPE.LAYER_SHOP_MODIFY)
                    }else{
                        ExternalFun.getEventCenter().emit("addShopModify");
                    }
                }else{
                    self.m_clickBuy = true;
                    self.pollingPay()
                }
			} else {// 提示错误信息
				ExternalFun.getToastLayer().showToast(2, pInfo.msg);
			}
		}
		// 请求商城信息
		HttpMgr.getInstance().checkShopModifyInfo(callBack);
    }
    initInfo(info) {
        if (!info) {
            log("[reqGetBankuptcyActData] not get info check it")
            return;
        }
        this.buy_lb.string = GlobalLanText.getStr("public_coin_str1")+ ExternalFun.formatNumber(Number(info.giftAmount))  //礼包价格
        this.buy_old_lb.string =  ExternalFun.formatNumber(Number(info.oldPrice))
        this.baifenbi_lb.string ="+"+info.giftRatio+"%"     
        let allAmount = Number(info.giveAmount)+Number(info.giftAmount)
        this.giveAmount_lb.string =GlobalLanText.getStr("public_coin_str1")+ExternalFun.formatNumber(Number(allAmount))  //总得到
        this.oldGiftAmount_lb.string =GlobalLanText.getStr("public_coin_str1")+ExternalFun.formatNumber(Number(info.giftAmount))  //原得到
        //info.BankruptcyGiftKitID 活动ID
        //status
        this.showCountTime(info?.lessTime, true)
    }
    private downTime = 0;
    showCountTime(countTime = null, st = false) {
        Tween.stopAllByTarget(this.time_node)
        if (countTime == null || countTime <= 0 || st == false) {
            this.time_node.active = false;
            return
        }

        this.time_node.active = st;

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
                        GlobalUserItem.m_BankruptcyActData.Switch = false
                        GlobalUserItem.m_BankruptcyActData.lessTime = 0
                        GlobalUserItem.isBankruptcy = false
                        GlobalUserItem.isBankruptcyPop = false
                        Tween.stopAllByTarget(this.time_node)
                        ExternalFun.getEventCenter().emit("MSG_GET_ACTVITY_CONFIG_UPDATE")
                        this.node.removeFromParent()
                        return;
                    }
                }
            })
            .delay(1)
        tween(this.time_node).repeatForever(downTimeAni).start()
    }
    pollingPay() {
        if (!this.m_infoData) {
            log("[pollingPay] not found minfodata check it")
            return
        }
        //商城充值接口
        SceneManager.getInstance().showWaitLayer(10);
        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("appKey=" + MultiPlatform.getInstance().getAppKey_gust())
        params.push("amount=" + this.m_infoData.giftAmount)
        params.push("goodsId=" + "")
        params.push("BankruptcyGiftKitId=" + this.m_infoData.BankruptcyGiftKitId)

        HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain + "pay/order/0", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err && info){
                log("[payCash] info", info)
                if(info.msg == "SUCCESS"){
                    // sys.openURL(info.data.succeedUrl)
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