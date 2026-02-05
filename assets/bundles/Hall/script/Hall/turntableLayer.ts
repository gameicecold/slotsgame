import { _decorator, Component, Node, Button, assetManager, instantiate, Sprite, Label, tween, log, sys, UITransform, v3, UIOpacity } from 'cc';
const { ccclass, property } = _decorator;

// import { on } from "cluster";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { MultiPlatform } from "../../../../Script/External/MultiPlatform";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HallHttpDataMgr } from "../External/HallDataMgr";
import { PmdRot } from "./PmdRot";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
// // 转盘界面

@ccclass('TurntableLayer')
export default class turntableLayer extends Component {
    @property(Node)
    imgBg: Node | null = null;

    @property(Node)
    turntableNode: Node | null = null;
    @property(Node)
    getCoinNode: Node | null = null;
    @property(Node)
    lbAddCashCoin: Node | null = null;

    @property(Button)
    spinBtn: Button | null = null;
    @property(Button)
    closeBtn: Button | null = null;
    @property(Node)
    award_temp: Node | null = null;
    @property(Node)
    ani_pic1: Node | null = null;
    @property(Node)
    ani_pic2: Node | null = null;
    @property(Node)
    testNode: Node | null = null;
    @property(Node)
    pigAni_awardPre: Node | null = null;
    @property(Node)
    pigAni_fNode: Node | null = null;
    @property(Node)
    pigAni_text: Node | null = null;
    @property(Node)
    pmd_node: Node | null = null;
    // 转盘信息
    private turntableData: any = null;
    private awardAmount: Array<number> = [];
    onLoad() {
        if (GlobalLanText.getLoadRemoteSwitch()) {
            this.initRemote()
        }
        this.initLanguage()
        this.getCoinNode.active = false;
        this.spinBtn.node.on("click", this.spinBtnFunc, this);
        this.closeBtn.node.on("click", this.closeBtnFunc, this);
    }
    start() {

        this.turntableData = HallHttpDataMgr.getInstance().turntableInfo;
        this.SpinAnimationInit()
        this.initView();

        // this.initNoticeInfo()
    }
    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }
    initLanguage() {
        if (GlobalLanText.getLanguage() == "India") {
            //默认位置
        } else if (GlobalLanText.getLanguage() == "Indonesia") {
            let lbAddCashCoinPos = this.lbAddCashCoin.getPosition()
            this.lbAddCashCoin.setPosition(v3(lbAddCashCoinPos.x + 67, lbAddCashCoinPos.y + 12, lbAddCashCoinPos.z))
            this.lbAddCashCoin.getComponent(Label).fontSize = 24
        } else if (GlobalLanText.getLanguage() == "Brazil") {
            //默认位置
        }
    }

    initRemote() {
        ExternalFun.delayDisplayWindow(this.node, "turntableLayer")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_luckyspin = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/luckyspin/"
        let url_1 = url_luckyspin + "turntable_di2.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, this.imgBg.getComponent(Sprite))
        //
        let url_2 = url_luckyspin + "spin_btn_nofree.png"
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2, this.spinBtn.node.getChildByName("Background").getComponent(Sprite))
        //
    }
    // 初始化界面
    initView() {
        this.turntableNode.removeAllChildren()
        this.lbAddCashCoin.getComponent(Label).string = "" + GlobalLanText.getStr("public_coin_str") + ExternalFun.formatNumber(Number(this.turntableData.amount))
        this.turntableNode.angle = 0;
        this.awardAmount = [];
        // 共8个奖品
        let Max_AWARD_NUM = 8;
        var awards = this.turntableData.awards;
        let boundle = assetManager.getBundle('Hall');
        for (let i = 0; i < Max_AWARD_NUM; i++) {
            let awardNode = instantiate(this.award_temp);
            awardNode.active = true;
            this.turntableNode.addChild(awardNode)
            awardNode.angle = 22.5 - (i + 1) * 45;
            // let rewardPanel = this.turntableNode.getChildByName("reward_" + (i+1));
            let spicon = awardNode.getChildByName("reward")
            let iconFrame = null;
            let amount = 0;
            if (awards[i].bonus == 0 && awards[i].cash > 0) {
                iconFrame = ExternalFun.getSingleSpriteFrame("gdHall/turntable/reword_coin", boundle);
                amount = awards[i].cash;
            } else {
                iconFrame = ExternalFun.getSingleSpriteFrame("gdHall/turntable/reword_bonus", boundle);
                amount = awards[i].bonus;
            }
            spicon.getComponent(Sprite).spriteFrame = iconFrame;
            let pText = awardNode.getChildByName("num")
            pText.getComponent(Label).string = ExternalFun.formatNumber(Number(amount)); //Math.floor
            this.awardAmount[awards[i].sort] = amount;
        }
        // this.ruleBtn.node.active = this.turntableData.awardType > 1;
        // this.spinBtn.interactable = this.turntableData.valid;
        let aniTween = tween()
            .delay(.5)
            .call(() => {
                // if(this.ani_pic1.active){
                //     this.ani_pic1.active = false
                //     this.ani_pic2.active = true
                // }else{
                //     this.ani_pic1.active = true
                //     this.ani_pic2.active = false
                // }
                let show = this.ani_pic1.active
                this.ani_pic1.active = !show
                this.ani_pic2.active = show

            })

        tween(this.testNode).repeatForever(aniTween).start()
    }

    SpinAnimationInit() {
        tween(this.turntableNode).stop()
        // this.turntableNode.stopAllActions();
    }

    // 弹框提示需要充值
    showRechargeView(awardType: number) {
        let self = this;
        let tips = "";
        let goodsId = 3
        let rechargeAmount = this.turntableData.amount//100;
        if (awardType == 2) {
            goodsId = 4;
        } else {
            goodsId = 5;
        }
        // tips = GlobalLanText.getStr("turntableLayer_tip1") + this.turntableData.amount + GlobalLanText.getStr("turntableLayer_tip2")
        tips = `اشحن بـ ${this.turntableData.amount} جنيه مصري، يمكنك الحصول على دورة مجانية`
        ExternalFun.getTipLayer().showTip(tips, () => {
            self.pollingPay(this.turntableData.turnTableId, rechargeAmount);
            // self.node.removeFromParent()
        }, 2);
        
        // this.pollingPay(this.turntableData.turnTableId, rechargeAmount);
    }
    checkShopModifyInfo() {
        let self = this;
        let callBack = function (err, pInfo) {
            log("[addAddCashLayer]", pInfo)
            if (pInfo && pInfo.code == 200) {
                // 显示填写CPF
                if (pInfo.data.type == "false") {
                    ExternalFun.getEventCenter().emit("addShopModify");
                } else {
                    self.pollingPay(self.turntableData.turnTableId, self.turntableData.amount)
                }
            } else {// 提示错误信息
                ExternalFun.getToastLayer().showToast(2, pInfo.msg);
            }
        }
        // 请求商城信息
        HttpMgr.getInstance().checkShopModifyInfo(callBack);
    }
    // 打开支付
    pollingPay(goodsId: number, price: number) {
        SceneManager.getInstance().showWaitLayer(10);

        let params = "userId=" + GlobalUserItem.dwUserID + "&turnTableId=" + goodsId + "&goodsId=" + "88888" + "&key=" + GlobalUserItem.szDynamicPass + "&price=" + price + "&appKey=" + MultiPlatform.getInstance().getAppKey_gust() + "&deviceId=" + MultiPlatform.getInstance().getAndroidID();
        let payuurl = GlobalUserItem.sPayDomain + "pay/order/0"  //"rout/payuPayment";
        if (PublicDefine.paysimulation) {
            payuurl = GlobalUserItem.sPayDomain + PublicDefine.paysimulationaction + '?'
        }
        // cc.sys.openURL(payuurl + params);
        // let appKey = MultiPlatform.getInstance().getAppKey_gust();
        // let params = "appKey=" + appKey + "&userId=" + GlobalUserItem.dwUserID + "&turntableId=" + goodsId + "&turntableRechargeAmount="+ price;
        // let payuurl = PublicDefine.MAIN_URL_HEAD + "active/turntableRecharge";
        // test
        HttpMgr.getInstance().sendRequest_fastGet(payuurl, params, (err, info) => {
            SceneManager.getInstance().hideWaitLayer();
            try {
                if (!err && info) {
                    if (info.msg == "SUCCESS") {
                        // succeedUrl
                        GlobalUserItem.isFromShopRecharge = true
                        log("[pollingPay]succeedUrl", info)
                        // sys.openURL(info.data.succeedUrl);
                        let wpos = this.spinBtn.node.parent.getComponent(UITransform).convertToWorldSpaceAR(this.spinBtn.node.position)
                        GlobalUserItem.posArr.push(wpos)

                        this.node.removeFromParent()
                        MultiPlatform.getInstance().callPayUrl(info.data.succeedUrl);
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

    // 播放转动动画
    SpinAnimation(data: any) {
        //this.turntableNode.stopAllActions(); 
        tween(this.turntableNode).stop()

        // 播放转盘音效
        AudioPlay.getInstance().playEffect("sound/turntable/turnplate_round");
        // tween( this.turntableNode.getComponent(UIOpacity)).to(5 ,{opacity:0}).start()
        tween(this.turntableNode)
            .by(5, { angle: 3600 + ((data.award.sort - 1) * 45 + 22.5) })
            //.by(5 ,{angle:3600+(22.5-(data.award.sort - 1) * 45)})
            .call(() => {
                AudioPlay.getInstance().playEffect("sound/turntable/turnplate_select");
                this.showGetItAni(this.awardAmount[data.award.sort], data.award);
            })
            .delay(2)
            .call(() => {
                this.spinBtn.interactable = true;
                this.SpinAnimationInit();
                this.turntableNode.angle = 0;
            }).start()
        // 播放转盘动画
        // this.turntableNode.runAction(sequence(
        //     rotateBy(5, 3600+((data.award.sort - 1) * 45-22.5)).easing(easeCircleActionOut()),
        //     callFunc(function(){
        //         AudioPlay.getInstance().playEffect("sound/turntable/turnplate_select");
        //         this.showGetItAni(this.awardAmount[data.award.sort], data.award);
        //     }, this, null),
        //     delayTime(2),
        //     callFunc( function(){
        //         this.spinBtn.interactable = true;
        //         this.SpinAnimationInit();
        //        // this.initView();
        //        this.turntableNode.angle = 0;
        //     }, this, null)
        // ))
    }

    //////////////////////////////////////////////
    // spin按钮实现
    spinBtnFunc() {
        // test
        // let data = {
        //     "award": {
        //         "awardClass": 2,
        //         "awardDesc": "Bonus5卢比",
        //         "awardId": 5,
        //         "awardName": "Bonus5",
        //         "bonus": 10,
        //         "cash": 0,
        //         "sort": 2
        //     }
        // }
        // this.SpinAnimation(data);
        // let wdPos = this.spinBtn.node.parent.getComponent(UITransform).convertToWorldSpaceAR(this.spinBtn.node.position)
        // ExternalFun.getEventCenter().emit("SHOW_COIN_ANI", { cash: 0, wordPos: wdPos })
        // return
        if (this.spinBtn.interactable == false) {
            log("spinBtnFunc wait")
            return
        }
        if (this.turntableData.valid == false) {
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("turntableLayer_str1"));
            return
        }
        if (this.turntableData.lottery == 0 && this.turntableData.valid) {
            this.showRechargeView(this.turntableData.awardType)
            return
        }
        let self = this;
        this.spinBtn.interactable = false;

        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "/turntable/get";
        let params = "userId=" + GlobalUserItem.dwUserID + "&awardType=" + this.turntableData.awardType +
            "&dynamicPassword=" + GlobalUserItem.szDynamicPass;
        HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, params, (err, pInfo) => {
            log("[tangligen] spinBtnFunc", pInfo)
            if (pInfo && pInfo.msg && self) {
                if (pInfo.msg == "SUCCESS") {
                    if (self.SpinAnimation) {
                        self.SpinAnimation(pInfo.data);
                    }
                    return
                } else {
                    ExternalFun.getToastLayer().showToast(2, pInfo.msg);
                    return
                }
            }
            ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("turntableLayer_str2"))
        })
    }

    // 关闭按钮实现
    closeBtnFunc() {
        this.refreshChipsIfChanged()
        this.node.removeFromParent();

        ExternalFun.getEventCenter().emit("CLOSE_POP_SHOW_OTHER")
    }

    // 显示获奖界面
    showGetItAni(amount, awardData) {

        if (awardData.bonus > 0) {
            // let boundle = cc.assetManager.getBundle('Hall');
            // // 播放猪的动画 todo

            // AudioPlay.getInstance().playEffect("sound/turntable/gold_libao")
            // let iconFrame = ExternalFun.getSingleSpriteFrame("gdHall/turntable/reword_bonus", boundle);

            // let reward = this.getCoinNode.getChildByName("reward").getComponent(cc.Sprite);
            // reward.spriteFrame = iconFrame;
            // let numText = this.getCoinNode.getChildByName("add_num").getComponent(cc.Label);
            // numText.string = "+" + amount;

            // this.getCoinNode.active = true;

            // this.node.runAction(cc.sequence(cc.delayTime(2), cc.callFunc(function(){
            //     this.hideGetItAni();
            // }, this, null)))
            this.showPigAni(awardData.bonus)
            //重新获取数据
            this.getTurnTableInfo()
        } else {
            let wdPos = v3(this.spinBtn.node.parent.getComponent(UITransform).convertToWorldSpaceAR(this.spinBtn.node.position))
            ExternalFun.getEventCenter().emit("SHOW_COIN_ANI", { cash: awardData.cash, wordPos: wdPos })
        }

        if (awardData.bonus == 0 && awardData.cash > 0) {
            // 更新金币
            GlobalUserItem.lUserScore = GlobalUserItem.lUserScore + awardData.cash;
            // 通知更新财富
            ExternalFun.getEventCenter().emit("UPDATE_GOLD");
            //重新获取数据
            this.getTurnTableInfo()
        }
        // add coin ani
    }
    // 关闭获奖界面
    hideGetItAni() {
        this.getCoinNode.active = false
        ExternalFun.getEventCenter().emit("RELOAD_GOLD");
    }
    // 刷新金币
    refreshChipsIfChanged() {
        let callback = function (isSucc, score) {
            if (isSucc) {
                if (Number(score) != Number(GlobalUserItem.lUserScore)) {
                    // 金币数有变动
                    GlobalUserItem.lUserScore = score;
                    ExternalFun.getToastLayer().showToast(2, GlobalLanText.getStr("turntableLayer_str3"));
                    // 通知更新金币 
                    ExternalFun.getEventCenter().emit("UPDATE_GOLD");
                    ExternalFun.getEventCenter().emit("UPDATE_ACTIVITYS");
                }
            }
        }
        HttpMgr.getInstance().queryUserScoreInfo(callback);
    }
    showPigAni(num) {

        // for (let im = 0; im < this.pigAni_fNode.children.length; im++) {
        //     this.pigAni_fNode.children[im].removeFromParent();
        // }

        this.getCoinNode.active = true;
        this.pigAni_text.getComponent(Label).string = "+" + num;
        this.pigAni_text.getComponent(UIOpacity).opacity = 0;

        var pOrgPos = this.pigAni_text.position
        let endPos = v3(this.pigAni_text.parent.getComponent(UITransform).convertToWorldSpaceAR(pOrgPos));

        this.pigAni_text.position = v3(pOrgPos.x, pOrgPos.y + 50, 0);

        tween(this.pigAni_text.getComponent(UIOpacity))
            .delay(1)
            .by(.5, { opacity: 255 })
            .start()

        tween(this.pigAni_text)
            .delay(1)
            .by(.5, { position: v3(0, 20, 0) })
            .delay(.5)
            .call(() => {
                this.pigAni_text.getComponent(UIOpacity).opacity = 0;
                this.pigAni_text.position = pOrgPos;
                this.hideGetItAni()
                // ani finish
            })
            .start()


        AudioPlay.getInstance().playEffect("sound/turntable/gold_libao")

        tween(this.getCoinNode)
            .delay(.5)
            .call(() => {
                AudioPlay.getInstance().playEffect("sound/turntable/gold_libao")
            })
            .start()

        // create pig and show ani
        let sp = v3(this.spinBtn.node.parent.getComponent(UITransform).convertToWorldSpaceAR(this.spinBtn.node.position))
        let sp1 = v3(this.pigAni_fNode.getComponent(UITransform).convertToNodeSpaceAR(sp));

        let ePos = v3(this.pigAni_fNode.getComponent(UITransform).convertToNodeSpaceAR(endPos))
        var pgArr = []
        let alre = this.pigAni_fNode.children.length > 0;

        for (let index = 0; index < 6; index++) {
            var pigNd;
            if (!alre) {
                pigNd = instantiate(this.pigAni_awardPre);
                this.pigAni_fNode.addChild(pigNd)
            } else {
                pigNd = this.pigAni_fNode.children[index]
            }


            let ofx = Math.random() * 100 - 50;
            let ofy = Math.random() * 100 - 50;
            pigNd.setPosition(v3(sp1.x + ofx, sp1.y + ofy, 0));
            pigNd.setScale(v3(.1, .1, .1))
            pigNd.getComponent(UIOpacity).opacity = 10
            pigNd.active = true

            pgArr.push(pigNd);
            tween(pigNd.getComponent(UIOpacity))
                .delay(index * .1)
                .to(.5, { opacity: 255 })
                .start()

            tween(pigNd)
                .delay(index * .1)
                .to(.5, { scale: v3(1, 1, 1) })//, opacity:255
                .to(1, { position: v3(ePos) })
                .call(() => {
                    pigNd.active = false;
                })
                .start()
        }

    }
    initNoticeInfo() {
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/lucyallmain/noticeByType", "type=3", (err, info) => {
            if (!err && info) {
                // cc.log("initNoticeInfo",info)
                let data = info.data
                if (data.valid) {
                    let info1 = data.notices.split("^")
                    // cc.log("[initNoticeInfo]", info1)
                    this.pmd_node.getComponent(PmdRot).onShowTurnTablePMD(info1)
                }
            }
        })
    }

    //重新获取数据
    getTurnTableInfo() {
        // 获取 转盘 数据
        this.spinBtn.interactable = false
        let param = "dynamicPassword=" + GlobalUserItem.szDynamicPass + "&userId=" + GlobalUserItem.dwUserID;
        let httphdUrl = PublicDefine.MAIN_URL_HEAD + "turntable/info";
        HttpMgr.getInstance().sendRequest_fastGet(httphdUrl, param, (err, pInfo) => {
            log(pInfo)
            this.spinBtn.interactable = true
            if (pInfo.code == 200) {
                HallHttpDataMgr.getInstance().turntableInfo = pInfo.data;
                this.turntableData = HallHttpDataMgr.getInstance().turntableInfo;
                this.scheduleOnce(() => {
                    this.initView()
                }, 1);

                // this.lbAddCashCoin.getComponent(Label).string = ""+GlobalLanText.getStr("public_coin_str")+this.turntableData.amount
            } else {
                // 提示错误信息
                ExternalFun.getToastLayer().showToast(2, pInfo.msg);
            }
        })
    }
}