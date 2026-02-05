import { _decorator, assetManager, builtinResMgr, Component, instantiate, Label, log, Node, PageView, ProgressBar, RichText, Sprite, tween, UITransform, v3 } from 'cc';
import { AudioPlay } from 'db://assets/Script/External/AudioPlay';
import { ExternalFun } from 'db://assets/Script/External/ExternalFun';
import { GlobalUserItem } from 'db://assets/Script/Model/GlobalUserItem';
import { HallHttpDataMgr } from '../../External/HallDataMgr';
import SceneManager from 'db://assets/Script/Model/SceneManager';
import { HttpMgr } from 'db://assets/Script/Net/HttpMgr';
import { PublicDefine } from 'db://assets/Script/Model/PublicDefine';
import { HUITYPE, PersistRootMgr } from '../../public/PersistRootMgr';
import HallGetCash from '../HallGetCash';
import { VipNewItem } from './VipNewItem';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';
const { ccclass, property } = _decorator;

@ccclass('VipNewLayer')
export class VipNewLayer extends Component {

    @property(Node)
    close_btn: Node = null;

    @property(Node)
    topUpBtn: Node = null;

    @property(Node)
    collectBtn: Node = null;

    @property(Node)
    recdPic: Node = null;

    @property(RichText)
    rText1: RichText = null;

    @property(RichText)
    rText2: RichText = null;

    @property(ProgressBar)
    vipPerBar: ProgressBar = null;

    @property(Sprite)
    spVipPic: Sprite = null;

    @property(Sprite)
    spVipPic1: Sprite = null;

    @property(Label)
    vipTextLb: Label = null;

    @property(RichText)
    rText3: RichText = null;

    @property(Label)
    giftTextLb: Label = null

    @property(Node)
    bottomPanelDot: Node = null;

    @property([Node])
    leftAArr: Array<Node> = []

    @property([Node])
    rightAArr: Array<Node> = []

    @property(Node)
    perTimeBar: Node = null;

    @property(PageView)
    m_pgView:PageView = null;

    @property(Node)
    pgItem:Node = null;

    private m_currentVipLevel = 0;
    private m_currentChoiceLv = 0;
    private m_rchargeMoney = 0;
    private m_vipInfo = null;
    // private m_levelArr = [
    //     2000, 80000, 100000, 300000, 500000, 1000000
    // ]
    private m_levelArr = [
        100, 5000 , 8000, 10000, 20000, 50000
    ]
    private mPerTime = [
        0, .3, .6, .8, .85, .86, .87, .88, .89,
    ]
    private m_canGetAward = false
    private m_canCollect = false;
    private m_ordercnt = 0;
    start() {

        this.close_btn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)
        this.topUpBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)

        // this.collectBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)

        // for (let index = 0; index < this.leftAArr.length; index++) {
        this.leftAArr[0].on(Node.EventType.TOUCH_END, this.onBtnCallBack1, this);
        this.leftAArr[0]["jumpTag"] = 1;
        // }

        // for (let index = 0; index < this.rightAArr.length; index++) {
        this.rightAArr[0].on(Node.EventType.TOUCH_END, this.onBtnCallBack1, this);
        this.rightAArr[0]["jumpTag"] = 2;
        // }
        let vipInfo = HallHttpDataMgr.getInstance().hallvipInfo
        // test
        // vipInfo.vIP1status = 2
        this.m_vipInfo = vipInfo
        this.m_currentVipLevel = Number(vipInfo.currentVipLevel)
        let rechargeMony = Number(vipInfo.successOrderAmount);
        this.m_rchargeMoney = rechargeMony;
        this.m_ordercnt = Number(vipInfo.successOrderCount);

        this.showTextInfo()

        this.upateVipInfo()

        this.createPageViewInfo()
        ExternalFun.getEventCenter().on("UPDATE_GOLD", this.onUpdataGold, this);
        ExternalFun.getEventCenter().on("GET_VIP_NEW_AWARD_INFO", this.onGetNewAwardInfo, this);

    }
    onUpdataGold(){
        this.showTextInfo()
    }

    onGetNewAwardInfo(){
        let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
        lp.getComponent(HallGetCash).set_getAwardNum(this.m_levelArr[0])
        lp.getComponent(HallGetCash).showLayerType(1)

        this.reqVipInfo()
    }

    createPageViewInfo(){
        this.m_pgView.removeAllPages();

        for (let index = 0; index < this.m_levelArr.length; index++) {
            const element = this.m_levelArr[index];
            let lNode = instantiate(this.pgItem)
            lNode.active = true
            lNode.position = v3(0,0,0)
            lNode.getComponent(VipNewItem).updateGData(this.m_vipInfo)
            lNode.getComponent(VipNewItem).showVipLev(index + 1, this.m_levelArr[index]);
            this.m_pgView.addPage(lNode)
        }

        this.m_pgView.scrollToPage(this.m_currentVipLevel, 0);
    }

    protected onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this)
    }
    showTextInfo() {
        // this.m_ordercnt = 9;
        // if(this.m_currentVipLevel == 0 && rechargeMony >= 2000){
        //     this.m_canGetAward = true
        // }
        // if (this.m_currentVipLevel == 0 && rechargeMony <= 2000){
        //     this.vipPerBar.progress = rechargeMony/2000;
        // }else{
        //     this.vipPerBar.progress = .98
        // }

        // this.vipPerBar.progress = perDeal;
        let perDeal = 0
        if (this.m_currentVipLevel >= 1) {
            if (this.m_ordercnt >= 1) {
                perDeal = 1;
            } else {
                perDeal = 0
            }
        }

        // let str = "Top up ₦2000 to become VIP1"
        // if (rechargeMony >= 0 && rechargeMony < 2000) {
        //     str = "Top up ₦2000 to become VIP1"
        // } else if (rechargeMony >= 2000 && rechargeMony < 22000) {
        //     str = "Top up to become VIP2"
        // } else if (rechargeMony >= 22000 && rechargeMony < 92000) {
        //     str = "There is still 7.5% left to complete the task!"
        // } else if (rechargeMony >= 92000 && rechargeMony < 172000) {
        //     str = "Top up > ₦ 80000, the mission is almost complete!"
        // } else if (rechargeMony >= 172000 && rechargeMony < 292000) {
        //     str = "Congratulations, 0.25% of the mission remains!"
        // } else if (rechargeMony >= 292000 && rechargeMony < 500000) {
        //     str = "Come on, the mission is almost completed!"
        // } else if (rechargeMony >= 500000 && rechargeMony < 700000) {
        //     str = "Top up ₦ 200000, the goal is almost reached!"
        // } else if (rechargeMony >= 700000 && rechargeMony < 5000000000) {
        //     str = "Come on, the mission is almost completed!"
        // } else {
        //     str = "Come on, the mission is almost completed!"
        // }



        log("[tangligen] this.m_ordercnt", this.m_ordercnt)
        // let str1 = `<color=#b85404>Recharge ₦2000 to upgrade to "VIP1"</color>`
        let str1 = `<color=#b85404>اشحن 100 جنيه مصري للترقية إلى "VIP1"</color>`

        // let str = "VIP1 can withdraw 2000 Naira every day"
        let str = `<color=#b85404>يمكن لحامل بطاقة "VIP1" سحب 100 جنيه مصري يوميًا</color>`
        if (this.m_ordercnt <= 0) {
            // str1 = `<color=#b85404>Recharge ₦2000 to upgrade to "VIP1"</color>`
            // str1 = `<color=#b85404>اشحن <color=#ff0000>${GlobalUserItem.getCurrentTagStr()}100</color> للترقية إلى "VIP1"</color>`

            // str = `<color=#b85404>"VIP1" can withdraw 2000 Naira every day</color>`
            // str = `<color=#b85404>"VIP1" يمكنه سحب <color=#ff0000>${GlobalUserItem.getCurrentTagStr()}100</color> يوميًا</color>`
        } else {
            // str = `<color=#b85404>Become "VIP2" and withdraw: </color><color=#ff0000> ${GlobalUserItem.getCurrentTagStr()}${GlobalUserItem.lUserScore}</color>`

            // str = `<color=#b85404>"VIP2" can withdraw funds from the account: <color=#ff0000>${GlobalUserItem.getCurrentTagStr()} ${GlobalUserItem.lUserScore}</color>`
            str = `<color=#b85404>يمكن لـ "VIP2" سحب الأموال من الحساب: ${GlobalUserItem.lUserScore} جنيه مصري</color>`
            if (this.m_ordercnt <= 4) {
                // str1 = "<color=#b85404>Come on, you will soon be able to upgrade to VIP2</color>"
                str1 = "<color=#b85404>هيا، ستتمكن قريبًا من الترقية إلى VIP2</color>"
                perDeal = this.mPerTime[this.m_ordercnt]
            } else {
                if (this.m_ordercnt >= 20) {
                    // str1 = "<color=#b85404>Come on, the mission is almost completed!</color>"
                    str1 = `<color=#b85404>هيا، سوف تتمكن قريبًا من الترقية إلى "VIP2"</color>`
                    perDeal = 0.985
                } else {
                    let index = this.m_ordercnt - 5;
                    let perText = ["5.0", "2.5", "1.25", "0.63", "0.16", "0.04", "0.02", "0.01",
                        "0.0049",
                        "0.0024",
                        "0.0012",
                        "0.0006",
                        "0.0003",
                        "0.0002",
                        "0.0001"]
                    // str1 = `<color=#b85404>Come on, you still need <color=#ff0000>${perText[index]}% </color> of gold coins to upgrade to VIP2</color>`
                    str1 = `<color=#b85404>ما زلت تحتاج إلى <color=#ff0000>${perText[index]}% </color> من العملات الذهبية للترقية إلى VIP2</color>`
                    // str1 = `<color=#b85404>لا تزال بحاجة إلى {}$% من العملات الذهبية للترقية إلى "VIP2"</color>`
                    // let perT = [.9, .95, .975, .975 + .65]
                    // let realNumArr = [15, 14 ,13, 12, 10, 8, 7, 6, 5, 4, 3,]
                    let countN = (98 - (Number(perText[index])))/100;
                    // let countN = (98 - (20-index))/100;
                    // for (let it = 0; it < index + 1; it++) {
                    //     countN += Number(perText[it]) / 100
                    // }
                    perDeal = countN
                }

            }
        }

        // this.vipPerBar.progress = perDeal;
        this.perTimeBar.getComponent(UITransform).width = 596 * perDeal;
        this.rText2.string = str1
        this.rText1.string = str

        let nLevel = this.m_currentVipLevel + 1;
        this.spVipPic.spriteFrame = ExternalFun.getSingleSpriteFrame(`newpic/viplevelpic/vip_icon_${nLevel}`, assetManager.getBundle("Hall"))
    }

    upateVipInfo() {
        // test

        // test

        if (this.m_currentVipLevel <= 0) {
            this.leftAArr[0].active = false
            this.leftAArr[1].active = true
        } else {
            this.leftAArr[0].active = true
            this.leftAArr[1].active = false
        }

        if (this.m_currentVipLevel >= 5) {
            this.rightAArr[0].active = false
            this.rightAArr[1].active = true
            // 最高5级别？
            this.m_currentVipLevel = 5
        } else {
            this.rightAArr[0].active = true
            this.rightAArr[1].active = false
        }

        // let str1 = "No withdrawal limit"
        // if (this.m_currentVipLevel < 1) {
        //     str1 = "₦2000"
        // }

        let nLevel = this.m_currentVipLevel + 1
        if (nLevel >= 6) {
            nLevel = 6;
        }

        // this.rText3.string = `<color=#b85404>1. Get VIP${nLevel} cash package
        // 2. Increase your chances of winning game jackpots
        // 3. Maximum daily withdrawal amount: </color><color=#ff0000>  ${str1} </color>`

//         this.rText3.string = `<color=#b85404>1. Get VIP${nLevel} cash package
// 2. Increase your chances of winning game jackpots
// 3. Maximum daily withdrawal amount: </color><color=#ff0000> ${str1} </color>`
//         log("[upateVipInfo] this.m_currentVipLevel", this.m_currentVipLevel)

        for (let index = 0; index < this.bottomPanelDot.children.length; index++) {
            const element = this.bottomPanelDot.children[index];
            element.getChildByName("pic_qiehuan02").active = !(this.m_currentVipLevel == index)
        }

//         this.vipTextLb.string = `VIP${nLevel} Privileges`


        
//         this.spVipPic1.spriteFrame = ExternalFun.getSingleSpriteFrame(`newpic/viplevelpic/vip_icon_${nLevel}`, assetManager.getBundle("Hall"))

//         this.giftTextLb.string = "₦" + (this.m_levelArr[this.m_currentVipLevel] || this.m_levelArr[5]) + ""

//         // 充值金 大于2000
//         // if(nLevel == 1 && this.m_rchargeMoney >= 2000){

//         // }
//         this.m_currentChoiceLv = nLevel;
//         if (nLevel >= 2) {
//             this.collectBtn.active = true
//             this.recdPic.active = false

//             this.m_canGetAward = true
//             let mtStr = this.m_canGetAward ? `ui-sprite-material` : `ui-sprite-gray-material`
//             this.collectBtn.getComponent(Sprite).customMaterial = builtinResMgr.get(mtStr)
//         } else {
//             // only vip1
//             // vip status 0 不可领取 1 可领取 2 已领取
//             let vStatus = this.m_vipInfo.vIP1status
//             // this.m_canGetAward = vStatus == 1;
//             if (vStatus == 2) {
//                 this.collectBtn.active = false
//                 this.recdPic.active = true
//             } else {
//                 this.collectBtn.active = true
//                 this.recdPic.active = false

//                 this.m_canCollect = vStatus == 1;
//                 this.m_canGetAward = true
//                 let mtStr = this.m_canGetAward ? `ui-sprite-material` : `ui-sprite-gray-material`
//                 this.collectBtn.getComponent(Sprite).customMaterial = builtinResMgr.get(mtStr)
//             }

//         }
    }

    updateItemInfo(){
        for (let index = 0; index < this.m_pgView.content.children.length; index++) {
            const element = this.m_pgView.content.children[index];
            element.getComponent(VipNewItem).updateGData(this.m_vipInfo)
            element.getComponent(VipNewItem).updateVStatus()
        }
    }

    update(deltaTime: number) {

    }
    onBtnCallBack(event) {
        let tg = event.target
        AudioPlay.getInstance().playWindowSound(1)
        if (tg == this.close_btn) {
            this.node.removeFromParent()
        } else if (tg == this.topUpBtn) {
            this.node.removeFromParent()
            let isNoFc = this.m_vipInfo.vIP4Activity != 1
            if (isNoFc) {
                ExternalFun.getEventCenter().emit("addCashLayer")
            } else {
                ExternalFun.getEventCenter().emit("OPEN_FIRST_CHARGE", { show: true })

            }

        } else if (tg == this.collectBtn) {
            if (this.m_canGetAward) {
                if (this.m_currentChoiceLv >= 2) {
                    ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("vipNewStr"), null, 1)
                    return
                }
                if (!this.m_canCollect) {
                    ExternalFun.getTipLayer().showTip(GlobalLanText.getStr("vipNewStr"), null, 1)
                    return
                }
                this.reqGetAward()
            }
        }
    }

    onBtnCallBack1(event) {
        let tg = event.target
        if (tg["jumpTag"] == 1) {
            // left vip-1
            this.m_currentVipLevel -= 1
        } else if (tg["jumpTag"] == 2) {
            // right vip + 1
            this.m_currentVipLevel += 1

            // this.m_ordercnt++;
            // this.showTextInfo()
        }

        this.m_pgView.scrollToPage(this.m_currentVipLevel, .5)

        AudioPlay.getInstance().playWindowSound(1)
        this.upateVipInfo()
    }
    reqGetAward() {
        SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/vip/get/award", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
            SceneManager.getInstance().hideWaitLayer()
            log("[showVipNewLayer] info", info)
            if (!err && info) {
                if (info.code == 200) {
                    let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
                    lp.getComponent(HallGetCash).set_getAwardNum(2000)
                    lp.getComponent(HallGetCash).showLayerType(1)

                    ExternalFun.getEventCenter().emit("RELOAD_GOLD")

                    this.reqVipInfo()
                    // 刷新vip

                } else {
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            } else {
                log("[getVipLevelInfo] http error")
            }
        })
    }

    reqVipInfo() {
        // SceneManager.getInstance().showWaitLayer(10);
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/vip/userinfo", "userId=" + GlobalUserItem.dwUserID, (err, info) => {
            // SceneManager.getInstance().hideWaitLayer()
            log("[showVipNewLayer] info", info)
            if (!err && info) {
                if (info.code == 200) {
                    HallHttpDataMgr.getInstance().hallvipInfo = info.data
                    // refresh vip info
                    let vipInfo = info.data
                    this.m_vipInfo = vipInfo
                    this.m_currentVipLevel = Number(vipInfo.currentVipLevel)
                    let rechargeMony = Number(vipInfo.successOrderAmount);
                    this.m_rchargeMoney = rechargeMony;
                    this.m_ordercnt = Number(vipInfo.successOrderCount);
                    this.showTextInfo()
                    this.upateVipInfo()
                    this.updateItemInfo()
                } else {
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            } else {
                log("[getVipLevelInfo] http error")
            }
        })
    }
}


