// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Label, Sprite, Node, tween, log, sys, v3, UITransform } from 'cc';
const { ccclass, property } = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import GameTool from "../../../../Script/Game/GameTool";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HUITYPE, PersistRootMgr } from "../public/PersistRootMgr";
import HallGetCash from "./HallGetCash";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('FirstRecharge')
export default class FirstRecharge extends Component {
    @property(Label)
    rightLb: Label | null = null;
    // @property(Node)
    // jinbi_spin: Node | null = null;

    // @property(Sprite)
    // rightPic: Sprite | null = null;
    // @property(Node)
    // dailyNums: Node | null = null;
    // @property(Node)
    // dailyReciveStas: Node | null = null;
    // @property(Label)
    // firstNumtip: Label | null = null;
    @property(Node)
    close_btn: Node | null = null;
    @property(Node)
    buy_btn: Node | null = null;
    @property(Label)
    buy_lb: Label | null = null;
    @property(Label)
    buy_lb1: Label | null = null;
    // @property(Label)
    // buy_lb2: Label | null = null;
    @property(Node)
    img_shuxian: Node | null = null;
    // @property(Node)
    // recive_btn: Node | null = null;
    // @property(Node)
    // time_node: Node | null = null;
    // @property(Label)
    // time_lb: Label | null = null;

    @property(Node)
    m_rootNode: Node | null = null;

    @property(Label)
    m_bounds: Label = null
    // LIFE-CYCLE CALLBACKS:
    private m_rechargeInfo = [
        100, 150, 500, 800
    ]
    private m_currentLev = 0;
    onLoad() {
        if (GlobalLanText.getLoadRemoteSwitch()) {
            // this.initRemote()
        }
        // this.initLanguage()
    }
    start() {

        this.m_rootNode.active = false;
        this.reqGetFirstChargeData()

        this.close_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.buy_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        // this.recive_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);

        // start scale ani
        // let runAni = tween()
        //     .to(.5, { scale: v3(0.9, 0.9, 0.9) })
        //     .to(.5, { scale: v3(1, 1, 1) })
        //     .delay(1 / 60)

        // tween(this.rightPic.node).repeatForever(runAni).start()
    }
    protected onDisable(): void {

        ExternalFun.getEventCenter().targetOff(this);

        // if(this.m_timer){
        //     clearInterval(this.m_timer);
        //     this.m_timer = null;
        // }
    }
    initLanguage() {
        // if(GlobalLanText.getLanguage() == "India" ){
        //     this.jinbi_spin.active = true
        // }else if(GlobalLanText.getLanguage() == "Indonesia" ){
        //     this.jinbi_spin.active = false
        //     let node_infoPos = this.buy_btn.getChildByName("node_info").getPosition()
        //     this.buy_btn.getChildByName("node_info").setPosition(v3(node_infoPos.x+30,node_infoPos.y,node_infoPos.z))     
        // }else if(GlobalLanText.getLanguage() == "Brazil"){
        //     this.jinbi_spin.active = false
        // }
    }

    private m_infoData = null;
    reqGetFirstChargeData() {
        // let param = "userId=" + GlobalUserItem.dwUserID
        // SceneManager.getInstance().showWaitLayer()
        // HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/firstRecharge/list", param, (err, info) => {
        //     SceneManager.getInstance().hideWaitLayer()
        //     try {
        //         if (!err && info) {
        //             if (info["code"] == 200) {
        //                 this.m_infoData = info["data"]
        //                 this.m_rootNode.active = true;
        //                 this.initInfo(info["data"])
        //                 log("[reqGetFirstChargeData] m_infoData", this.m_infoData)
        //             } else {
        //                 this.node.removeFromParent();
        //                 ExternalFun.getToastLayer().showToast(1.5, info["msg"]);
        //             }
        //         } else {
        //             this.node.removeFromParent();
        //             log("[reqGetFirstChargeData] not data check it")
        //         }
        //     } catch (error) {
        //         this.node.removeFromParent();
        //         log("[reqGetFirstChargeData] error info", error)
        //     }
        // })

        // new
        let param = "userId=" + GlobalUserItem.dwUserID
        SceneManager.getInstance().showWaitLayer()
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/vip/userinfo", param, (err, info) => {
            SceneManager.getInstance().hideWaitLayer()
            try {
                if (!err && info) {
                    if (info["code"] == 200) {
                        this.m_infoData = info["data"]
                        this.m_rootNode.active = true;
                        // this.initInfo(info["data"])
                        log("[reqGetFirstChargeData] m_infoData", this.m_infoData)
                        for (let index = 0; index < 4; index++) {
                            if(this.m_infoData[`vIP${index + 1}Activity`] == 1){
                                this.m_currentLev = index;
                                break
                            }
                        }
                        this.initInfo1(this.m_currentLev)

                    } else {
                        this.node.removeFromParent();
                        ExternalFun.getToastLayer().showToast(1.5, info["msg"]);
                    }
                } else {
                    this.node.removeFromParent();
                    log("[reqGetFirstChargeData] not data check it")
                }
            } catch (error) {
                this.node.removeFromParent();
                log("[reqGetFirstChargeData] error info", error)
            }
        })
    }

    PayCash(price, actNum) {

        // test
        // GlobalUserItem.isFromShopRecharge = true
        // let wpos = this.buy_btn.parent.getComponent(UITransform).convertToWorldSpaceAR(this.buy_btn.position)
        // GlobalUserItem.posArr.push(wpos)
        // this.node.removeFromParent()

        // ExternalFun.getEventCenter().emit("REQ_SHOW_HALL_GOLD_ANI")
        // return
        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("appKey=" + MultiPlatform.getInstance().getAppKey_gust())
        params.push("amount=" + price)
        params.push("goodsId=1000")
        params.push("activity=" + actNum)
        SceneManager.getInstance().showWaitLayer(10)
        HttpMgr.getInstance().sendRequest_fastGet(GlobalUserItem.sPayDomain + "pay/order/0", params.join("&"), (err, info) => {
            SceneManager.getInstance().hideWaitLayer();
            if (!err && info) {
                log("[payCash] info", info)
                if (info.msg == "SUCCESS") {
                    // sys.openURL(info.data.succeedUrl)
                    // need test
                    GlobalUserItem.isFromShopRecharge = true
                    let wpos = this.buy_btn.parent.getComponent(UITransform).convertToWorldSpaceAR(this.buy_btn.position)
                    GlobalUserItem.posArr.push(wpos)
                    this.node.removeFromParent()
                    MultiPlatform.getInstance().callPayUrl(info.data.succeedUrl)
                } else {
                    ExternalFun.getToastLayer().showToast(1.5, info.msg);
                }
            } else {
                log("[payCash not found info]")
            }
        })
    }

    private m_clickBuy = false;
    btnCallback(event) {
        let tag = event.target;
        if (tag == this.close_btn) {

            AudioPlay.getInstance().playWindowSound(0);
            this.node.removeFromParent();
            if (!this.m_clickBuy && this.m_show) {
                // show shop
                ExternalFun.getEventCenter().emit("addCashLayer");
            } else {
                ExternalFun.getEventCenter().emit("CLOSE_POP_SHOW_OTHER")
            }

            if (this.m_clickBuy) {
                // refrsh info
                ExternalFun.getEventCenter().emit("REFRESHGOLD_EMAIL");
            }
        } else if (tag == this.buy_btn) {
            // this.checkShopModifyInfo()
            let successOrderCount = this.m_currentLev
            this.PayCash(this.m_rechargeInfo[successOrderCount] || 10000, successOrderCount + 1)
        }
    }
    checkShopModifyInfo() {
        let self = this;
        let callBack = function (err, pInfo) {
            log("[addAddCashLayer]", pInfo)
            if (pInfo && pInfo.code == 200) {
                // 显示填写CPF
                if (pInfo.data.type == "false") {
                    if (GlobalUserItem.SCENE_TAG == PublicDefine.SCENE_TAG_GAME) {
                        PersistRootMgr.getInstance().addLayer(HUITYPE.LAYER_SHOP_MODIFY)
                    } else {
                        ExternalFun.getEventCenter().emit("addShopModify");
                    }
                } else {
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
    initInfo1(curLen) {
        // let curLen = 0
        let ret = this.m_rechargeInfo[curLen] || 10000;
        this.m_bounds.string = GlobalUserItem.getCurrentTagStr() + (ret * 2 + ret)
        this.buy_lb.string = GlobalUserItem.getCurrentTagStr() + (ret * 2 + ret)
        this.buy_lb1.string = GlobalUserItem.getCurrentTagStr() + ret
    }

    initInfo(info) {
        if (!info) {
            log("[reqGetFirstChargeData] not get info check it")
            return;
        }

        this.rightLb.string = info.proportion + "%";
        this.buy_lb.string = GlobalLanText.getStr("public_coin_str1") + "" + ExternalFun.formatNumber(Number(info.oldPrice))
        this.buy_lb1.string = `${GlobalLanText.getStr("public_coin_str1")}${ExternalFun.formatNumber(Number(info.price))}`

        this.m_bounds.string = GlobalLanText.getStr("public_coin_str1") + info.bonus
        // this.buy_lb2.string = GlobalLanText.getStr("firstRecharge_uiStr1")
        // if (GlobalLanText.getLanguage() == "India") {
        //     this.firstNumtip.string = `+${info.bonus} ` + GlobalLanText.getStr("firstRecharge_string1")
        // }else if (GlobalLanText.getLanguage() == "Brazil"){
        //     this.firstNumtip.node.active = false
        // }else if (GlobalLanText.getLanguage() == "Indonesia"){
        //     // this.firstNumtip.node.active = false
        //     // let buylbpos = this.buy_lb.node.getPosition()
        //     // let buylbpos_1 = this.buy_lb1.node.getPosition()
        //     // let buylbpos_2 = this.buy_lb2.node.getPosition()
        //     // let img_shuxianPos = this.img_shuxian.getPosition()
        //     // this.buy_lb.node.setPosition(v3(buylbpos.x+60 ,buylbpos.y+25 ,buylbpos.z))
        //     // this.buy_lb2.node.setPosition(v3(buylbpos_2.x+60 ,buylbpos_2.y+25 ,buylbpos_2.z))
        //     // this.img_shuxian.setPosition(v3(img_shuxianPos.x+60 ,img_shuxianPos.y+25 ,img_shuxianPos.z))

        //     // this.buy_lb1.verticalAlign = Label.VerticalAlign.CENTER
        //     // this.buy_lb1.node.setPosition(v3(buylbpos_1.x-100 ,buylbpos_1.y-20 ,buylbpos_1.z))
        // }

        // for (let index = 0; index < this.dailyNums.children.length; index++) {
        //     let cLb = this.dailyNums.children[index].getComponent(Label)
        //     cLb.string = GlobalUserItem.getCurrentTagStr() + ExternalFun.formatNumber(Number(info.giftList[index]))
        // }

        // if (info.shop) {
        //     this.buy_btn.active = false;
        //     if (info.status == 1) {
        //         this.time_node.active = true;
        //         this.recive_btn.active = false;
        //         this.showCountTime(info?.countdown, true)
        //     } else if (info.status == 2) {
        //         this.recive_btn.active = true;
        //         this.time_node.active = false;
        //     } else {
        //         this.recive_btn.active = false;
        //         this.time_node.active = false;
        //         this.showCountTime(0, false)
        //     }
        // } else {
        //     this.buy_btn.active = true;
        //     this.recive_btn.active = false;
        // }

        // // finish tag
        // let finishArr = []
        // if (info.getNumber == 0) {
        //     finishArr = [0, 0, 0]
        // } else if (info.getNumber == 1) {
        //     finishArr = [1, 0, 0]
        // } else if (info.getNumber == 2) {
        //     finishArr = [1, 1, 0]
        // } else {
        //     finishArr = [1, 1, 1]
        // }

        // for (let index = 0; index < this.dailyReciveStas.children.length; index++) {
        //     let dlt = this.dailyReciveStas.children[index]
        //     dlt.active = finishArr[index] == 1 ? true : false;
        // }

    }
    private downTime = 0;
    showCountTime(countTime = null, st = false) {
        // tween(this.time_node).stop();
        // if (countTime == null || countTime <= 0 || st == false) {
        //     this.time_node.active = false;
        //     return
        // }

        // this.time_node.active = st;

        // this.downTime = countTime
        // let downTimeAni = tween()
        //     .call(() => {
        //         if (this && this.node) {
        //             if (this.downTime > 0 && this.time_lb) {
        //                 this.time_lb.string = GameTool.timeStampToClock(this.downTime);
        //                 this.downTime -= 1;
        //             } else {
        //                 this.time_node.active = false;
        //                 tween(this.time_node).stop();
        //                 return;
        //             }
        //         }
        //     })
        //     .delay(1)

        // tween(this.time_node).repeatForever(downTimeAni).start()
    }
    pollingPay() {
        if (!this.m_infoData) {
            log("[pollingPay] not found minfodata check it")
            return
        }

        SceneManager.getInstance().showWaitLayer(10);

        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("goodsId=" + this.m_infoData.id)
        params.push("key=" + GlobalUserItem.szDynamicPass)
        params.push("price=" + this.m_infoData.price)
        params.push("appKey=" + MultiPlatform.getInstance().getAppKey_gust())
        params.push("deviceId=" + MultiPlatform.getInstance().getAndroidID())

        let reqUrl = GlobalUserItem.sPayDomain + "rout/payuPayment"
        // 模拟支付？？
        if (PublicDefine.paysimulation) {
            reqUrl = GlobalUserItem.sPayDomain + PublicDefine.paysimulationaction;
        }

        HttpMgr.getInstance().sendRequest_fastGet(reqUrl, params.join("&"), (err, info) => {
            SceneManager.getInstance().hideWaitLayer();
            try {
                if (!err && info) {
                    if (info.msg == "SUCCESS") {
                        // succeedUrl
                        log("[pollingPay]succeedUrl", info)
                        // sys.openURL(info.data.succeedUrl);
                        MultiPlatform.getInstance().callPayUrl(info.data.succeedUrl)
                        return;
                    } else {
                        ExternalFun.getToastLayer().showToast(1.5, info.msg);
                    }
                }
            } catch (error) {
                log("[pollingPay] req error")
            }
        })


    }
    reciveAward() {

        SceneManager.getInstance().showWaitLayer(10);

        let rUrl = PublicDefine.MAIN_URL_HEAD + "/active/firstRecharge/gift"
        HttpMgr.getInstance().sendRequest_fastGet(rUrl, "userId=" + GlobalUserItem.dwUserID, (err, info) => {
            SceneManager.getInstance().hideWaitLayer();
            try {
                if (!err && info) {
                    if (info.code == 200) {
                        // get award succ
                        // show giftaward pop
                        let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
                        lp.getComponent(HallGetCash).set_getAwardNum(info.data.gift)
                        lp.getComponent(HallGetCash).showLayerType(1)

                        this.m_infoData.getNumber += 1;
                        if (this.m_infoData.status == 2) {
                            this.m_infoData.status = 1;
                        }
                        if (this.m_infoData.getNumber == 3) {
                            this.m_infoData.status = 3;
                        }
                        this.m_infoData.Countdown = info.data.Countdown;

                        GlobalUserItem.lUserScore += info.data.gift;
                        ExternalFun.getEventCenter().emit("UPDATE_GOLD");
                        // this.initInfo(this.m_infoData);
                    }
                }

            } catch (error) {
                log("[reciveAward] error", error)
            }
        })
    }
    private m_show = false;
    setCloseShowShopLayer(bshow = false) {
        this.m_show = bshow;
    }
    //    // update (dt) {}
}