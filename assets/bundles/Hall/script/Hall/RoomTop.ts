
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { Button, Component, Label, Prefab, Renderer, Sprite, _decorator, Node, sys, log, instantiate, UITransform, Vec3, v3, Camera, director, sp, Layers, Layout, isValid } from "cc";
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import { HeadSprite } from "../../../../Script/External/HeadSprite";
import GameTool from "../../../../Script/Game/GameTool";
import { GameFrameEngine } from "../../../../Script/Model/GameFrameEngine";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
// import FLgtex from "../../texture/liHall/GListM/Flsgute/FLgtex";
import { PlazaLayer } from "../Client/PlazaLayer";
import { HallDataMgr, HallHttpDataMgr } from "../External/HallDataMgr";
import { PersistRootMgr } from "../public/PersistRootMgr";
import CoinAction from "./CoinAction";
import { rwdList } from "./rwdList";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

const { ccclass, property } = _decorator;

@ccclass("RoomTop")
export class RoomTop extends Component {

    @property(Sprite)
    icon: Sprite = null;

    @property(Sprite)
    headFramePic: Sprite = null;

    @property(Label)
    lab_nickname: Label = null;
    @property(Label)
    lab_uid: Label = null;
    @property(Label)
    lab_goldNum: Label = null;
    @property(Label)
    ltabCaback: Label = null;

    // @property(Node)
    // vplev: Node = null;
    // @property(Button)
    // bvptp: Button = null;
    // @property(Button)
    // bvpdn: Button = null;
    // @property(Node)
    // vmskpro: Node = null;

    // @property(Button)
    // btn_withdrawal: Button = null;
    @property(Button)
    btZZ: Button = null;
    @property(Button)
    btn_Service: Button = null;
    @property(Button)
    btn_Sharing: Button = null;
    @property(Button)
    btn_Setup: Button = null;
    @property(Button)
    btn_addcash: Button = null;
    @property(Button)
    btn_Recharge: Button = null;
    @property(Button)
    btn_userCenter: Button = null;
    // @property(Button)
    // btn_Sign: Button = null;
    @property(Button)
    badWkVp: Button = null;
    @property(Button)

    // vip
    bvip_btn: Button = null;
    @property(Button)
    bSignIn: Button = null;
    @property(Button)
    bivtpdd: Button = null;

    // @property(Button)
    // bbigwk: Button = null;
    // @property(Button)
    // bbigcz: Button = null;
    // @property(Button)
    // bbigshare: Button = null;
    // @property(Button)
    // bbigvp: Button = null;
    // @property(Node)
    // gadvergao: Node = null;

    @property(Button)
    but_cashback: Button = null;
    // @property(Node)
    // title_cashback: Node = null;

    @property(Button)
    btn_Mail_Newst: Button = null;
    @property(Button)
    bcircleZ: Button = null;

    @property(Prefab)
    coinAniPre: Prefab = null;

    // @property(Node)
    // hallAniStar: Node = null;

    @property(Node)
    eventCenter_btn: Node = null;

    @property(Node)
    freshSale_btn: Node = null;

    @property(Node)
    roomLayerNode: Node = null;

    @property(Node)
    btn_newvipB:Node = null;

    // @property(Node)
    // downBtnArr: Node = null;
    // @property(Node)
    // hallBottonmBg: Node = null;
    // @property(Node)
    // hallBottonmBg_1: Node = null;

    // @property(Node)
    // lobycionNd: Node = null;

    // @property(Node) //c测试
    // addcashSk:Node = null;

    private hallLayerSp: PlazaLayer = null;
    setHallSp(sp: PlazaLayer) {
        this.hallLayerSp = sp;
    }
    // public reShowBuy = false

    // LIFE-CYCLE CALLBACKS:
    onLoad() {
        // if (GlobalLanText.getLoadRemoteSwitch()) {
        //     this.initRemote()
        //     // this.initRemoteAni()
        // }
        this.initLanguageView()
    }
    private _mmflg: Sprite = null;
    start() {
        this.addEvents();
        // this.hallAniStar.active = true;
        if (!GlobalUserItem.bGGcheck) {
            this._mmflg = this.node.getChildByName("gvert").getComponent(Sprite);
            // var arr = this._mmflg.getComponent(Renderer).material
            // this.bcircleZ.node.children[0].getComponent(Sprite).setMaterial(0,arr[0]);
            // this.bcircleZ.node.children[0].addComponent(FLgtex);

            // this.btn_Sharing.node.children[0].getComponent(Sprite).setMaterial(0,arr[0]);
            // this.btn_Sharing.node.children[0].addComponent(FLgtex);

            // this.btn_Mail_Newst.node.children[0].getComponent(Sprite).setMaterial(0,arr[0]);
            // this.btn_Mail_Newst.node.children[0].addComponent(FLgtex);


            // let fluxaybcircleZ = this.headFramePic.getComponent(FLgtex);
            // if(fluxaybcircleZ)fluxaybcircleZ.setFluxayShader(true,1,5);

            // let fluxayShare = this.btn_Sharing.node.children[0].getComponent(FLgtex);
            // if(fluxayShare)fluxayShare.setFluxayShader(true,1,5);
            // let fluxaybmail = this.btn_Mail_Newst.node.children[0].getComponent(FLgtex);
            // if(fluxaybmail)fluxaybmail.setFluxayShader(true,1,5);
        }
    }
    initLanguageView() {
        // if (GlobalLanText.getLanguage() == "India") {
        //     this.hallBottonmBg.active = true
        //     this.hallBottonmBg_1.active = false
        //     this.downBtnArr.getComponent(Layout).paddingLeft = 120
        //     this.downBtnArr.getComponent(Layout).spacingX = 120
        // } else if (GlobalLanText.getLanguage() == "Brazil" || GlobalLanText.getLanguage() == "Indonesia") {
        //     this.hallBottonmBg.active = false
        //     this.hallBottonmBg_1.active = true
        //     this.downBtnArr.getComponent(Layout).paddingLeft = 160
        //     this.downBtnArr.getComponent(Layout).spacingX = 160
        //     this.but_cashback.node.active = false
        // }
    }
    initRemote() {
        // ExternalFun.delayDisplayWindow(this.node)
        // let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        // let url_Habodlz = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/Habodlz/"
        // let url_1 = url_Habodlz + "bdyemail.png"
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1, this.btn_Mail_Newst.node.getChildByName("Background").getComponent(Sprite))
        // //
        // let url_2 = url_Habodlz + "cosit.png"
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2, this.btn_Service.node.getChildByName("cosit").getComponent(Sprite))
        // //
        // let url_3 = url_Habodlz + "badizout.png"
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3, this.btZZ.node.getComponent(Sprite))
        // //
        // let url_4 = url_Habodlz + "zskbus.png"
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4, this.but_cashback.node.getComponent(Sprite))

        // let url_5 = url_Habodlz + "home_button_event.png"
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5, this.eventCenter_btn.getChildByName("Background").getComponent(Sprite))
    }
    initRemoteAni() {
        // //周卡
        // let url_WeeklyVip = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/WeeklyVip"
        // let Spk_1 = this.badWkVp.node.getChildByName("aninode").getComponent(sp.Skeleton)
        // ExternalFun.getInstance().loadRemoteSkeleton(url_WeeklyVip, "WeeklyVip", Spk_1)
        // //签到
        // let url_DailyCashBack = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/DailyCashBack"
        // let Spk_2 = this.bSignIn.node.getChildByName("aninode").getComponent(sp.Skeleton)
        // ExternalFun.getInstance().loadRemoteSkeleton(url_DailyCashBack, "7luck", Spk_2)
        // //首冲
        // let url_GradationRecharge = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/GradationRecharge"
        // let Spk_3 = this.freshSale_btn.getChildByName("aninode").getComponent(sp.Skeleton)
        // ExternalFun.getInstance().loadRemoteSkeleton(url_GradationRecharge, "GradationRecharge", Spk_3)
        // //邀请
        // let url_Invite = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/Invite"
        // let Spk_4 = this.btn_Sharing.node.getChildByName("aninode").getComponent(sp.Skeleton)
        // ExternalFun.getInstance().loadRemoteSkeleton(url_Invite, "Invite", Spk_4)
        // //vip
        // let url_Vip = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/Vip"
        // let Spk_5 = this.bvip_btn.node.getChildByName("aninode").getComponent(sp.Skeleton)
        // ExternalFun.getInstance().loadRemoteSkeleton(url_Vip, "Vip", Spk_5)
        // //lobycion
        // let url_lobycoin = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/lobycoin"
        // let Spk_6 = this.lobycionNd.getComponent(sp.Skeleton)
        // ExternalFun.getInstance().loadRemoteSkeleton(url_lobycoin, "lobycoin", Spk_6, "animation")
        // //ADDCOIN
        // let url_add_cash = GlobalLanText.lanDownLoadUrl + "hall/texture/anidir/add_cash"
        // let Spk_7 = this.btn_Recharge.node.getChildByName("ani_shop").getComponent(sp.Skeleton)
        // ExternalFun.getInstance().loadRemoteSkeleton(url_add_cash, "add_cash", Spk_7)
    }
    public addEvents() {
        this.btn_newvipB.on(Node.EventType.TOUCH_END, this.onClickBack1, this)
        this.btZZ.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);

        this.btn_Service.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        this.btn_Sharing.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        this.btn_Setup.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        this.btn_addcash.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        this.btn_Recharge.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        // this.btnBlind.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        this.btn_userCenter.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);

        this.but_cashback.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);

        this.btn_Mail_Newst.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        this.bcircleZ.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        this.badWkVp.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        this.bvip_btn.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);

        this.bSignIn.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        this.bivtpdd.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);

        this.eventCenter_btn.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        this.freshSale_btn.on(Node.EventType.TOUCH_END, this.onClickBack, this);

        // this.bvptp.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        // this.bvpdn.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        // this.bbigcz.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        // this.bbigshare.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        // this.bbigvp.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);
        // this.bbigwk.node.on(Node.EventType.TOUCH_END, this.onClickBack, this);

        ExternalFun.getEventCenter().on("REFLASH_MAIL_TIP", this.refreshMaillTips, this);    // 刷新邮件提醒红点
        // ExternalFun.getEventCenter().on("REFLASH_SIGNIN", this.flushSignInBtnShow, this);    // 刷新签到按钮
        // ExternalFun.getEventCenter().on("REFLASH_BONUS", this.flushBonus, this);    // 刷新储蓄罐 

        ExternalFun.getEventCenter().on("SHOW_COIN_ANI", this.addCoinAniLayer, this);

        ExternalFun.getEventCenter().on("MSG_GET_ACTVITY_CONFIG_UPDATE", this.updateActConfig, this)

    }

    //按钮点击-林
    private onClickBack(event) {
        // log("onClickBack");
        this.hallLayerSp.onClickBack(event);
    }

    public onClickBack1(event){
        ExternalFun.getEventCenter().emit("OPEN_VIP_CENTER_LAYER")
    }

    public GGCheckLogic() {
        // this.btn_addcash.node.active = !GlobalUserItem.bGGcheck&&GlobalUserItem.openaddcash;
        // this.btn_Recharge.node.active = !GlobalUserItem.bGGcheck&&GlobalUserItem.openaddcash;
        this.btn_addcash.node.active = !GlobalUserItem.bGGcheck;
        this.btn_Recharge.node.active = !GlobalUserItem.bGGcheck;

        // this.btn_Sign.node.active = (GlobalUserItem.openSign&&!GlobalUserItem.bGGcheck)?true:false;
        this.bcircleZ.node.active = !GlobalUserItem.bGGcheck;
        this.but_cashback.node.active = (!GlobalUserItem.bGGcheck) ? true : false;
        // this.badWkVp.node.active = !GlobalUserItem.bGGcheck;
        // this.btn_Sharing.node.active = !GlobalUserItem.bGGcheck;
        var ocunt = 0
        if (GlobalUserItem.szUserDataJson) {
            ocunt = GlobalUserItem.szUserDataJson;
        }
        // var ocunt = GlobalUserItem.szUserDataJson.BuyWeekVipCount || 0;
        // this.bfirstadd.node.active = !GlobalUserItem.bGGcheck&&ocunt == 0;//先隐藏 通过逻辑打开
        this.initPDDBtn();
        // this.vplev.active = GlobalUserItem.bGGcheck?false:true;
        // this.bvpdn.node.active = GlobalUserItem.bGGcheck?false:true;
        // this.bbigshare.node.active = !GlobalUserItem.bGGcheck&&GlobalUserItem.bOpenShare>0;
        // this.gadvergao.active = !GlobalUserItem.bGGcheck;
        // this.bbigwk.node.active = !GlobalUserItem.bGGcheck;
    }

    initWkInfo() {
        // var ocunt = GlobalUserItem.szUserDataJson.BuyWeekVipCount || 0;
        var ocunt = 0
        if (GlobalUserItem.szUserDataJson) {
            ocunt = GlobalUserItem.szUserDataJson;
        }
        // this.bfirstadd.node.active = !GlobalUserItem.bGGcheck&&ocunt == 0;//先隐藏 通过逻辑打开
    }

    initNickName() {
        var nameStr = GlobalUserItem.szNickName;
        GameTool.setNameLimit(nameStr, this.lab_nickname, 10);
    }

    public initAccount() {
        //初始化数据
        this.lab_uid.string = GlobalLanText.getStr("roomTop_str1") + GlobalUserItem.dwGameID + "";
        this.initNickName();
        var gold = GameTool.getGoldText2(GlobalUserItem.lUserScore);
        if (!GlobalUserItem.bGGcheck) {
            var newac = sys.localStorage.getItem("newAccount_" + GlobalUserItem.dwGameID);
            if (newac == 1) {
                this.setGoldNum("" + 0);
            } else {
                this.setGoldNum(gold);
            }
        } else {
            this.setGoldNum(gold);
        }
        if (GlobalUserItem.szUserDataJson) {
            var al = GlobalUserItem.szUserDataJson.CanCashBack + GlobalUserItem.szUserDataJson.CashBack;
            this.ltabCaback.string = `${al}`;
        }

        // log("[initAccount] GlobalUserItem", GlobalUserItem)
        //创建头像
        HeadSprite.showHeadImg(this.icon.node, GlobalUserItem, true);

        // if (GlobalLanText.getLanguage() == "India" || GlobalLanText.getLanguage() == "Indonesia") {
        //     this.icon.node.setScale(v3(1.2, 1.2, 1.2))
        // }
    }

    // 设置金币值
    public setGoldNum(numStr: string) {
        this.lab_goldNum.string = ExternalFun.formatNumber(Number(numStr))
    }

    updateWeekRed() {
        log("fhewk");
        ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
    }

    onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this);
    }

    //更新昵称
    public onUpdataNick(event) {
        this.initNickName();
    }
    //更新头像
    public onUpdataFace(event) {
        HeadSprite.showHeadImg(this.icon.node, GlobalUserItem, true);
    }
    // 更新金币
    public onUpdataGold() {
        var gold = GameTool.getGoldText2(GlobalUserItem.lUserScore);
        this.setGoldNum(gold);
    }

    public onUpdataAccount() {
        this.initAccount();
    }
    redkdg(data) {
        log("sdfawe2");
        // this.rekdg(data);
        var red = this.bcircleZ.node.getChildByName("red");

        if (!GlobalUserItem.bGGcheck) {
            // var isdk = GlobalUserItem.szUserDataJson.AtypeRoundCount>0 || GlobalUserItem.szUserDataJson.BtypeRoundCount>0;
            var isdk = GlobalUserItem.szUserDataJson.cbHaveTurnTable > 0;
            red.active = isdk;
        } else {
            red.active = false;
        }

    }
    onSignState() {
        // var signState = HallDataMgr.getInstance().signInfo;
        // var red = this.btn_Sign.node.getChildByName("red");
        // if(!GlobalUserItem.bGGcheck){
        // 	signState.bTodayChecked
        //     red.active = !signState.bTodayChecked;
        // }else{
        //     red.active = false;
        // }
    }
    onRewardInfo(data) {
        this.redkdg(null);

        if (data.GiveScore <= 0 && data.GiveCashBack <= 0 && data.GiveARound <= 0 && data.GiveBRound <= 0) {
            return;
        }
        var layer = PersistRootMgr.getInstance().addRwardListPre();
        var laysp = layer.getComponent(rwdList);
        laysp.createList(data);
        ExternalFun.getEventCenter().emit("MSG_UPDATE_WEATH");
    }
    initPDDBtn() {
        var pddGain = sys.localStorage.getItem("pddGain" + GlobalUserItem.dwGameID);
        if (!pddGain) {
            this.bivtpdd.node.active = !GlobalUserItem.bGGcheck;
        } else {
            this.bivtpdd.node.active = false;
        }
    }

    onclickshuiguo() {
        // let bundleName = "LuxuryFruit";
        // assetManager.loadBundle(bundleName, (err, bundle) => {
        //     log("loadBundle", err)
        //     log("loadBundle", bundle)
        //     if (!err) {
        //         GlobalUserItem.SCENE_TAG = PublicDefine.SCENE_TAG_GAME;
        //         SceneManager.getInstance().runScene("LuxuryFruit", "images", true, true, bundle);
        //     }
        // });
        var info = GlobalUserItem.getMinRoomByKindID(PublicDefine.WkingID_Slots);
        var rinfo = info;
        GlobalUserItem.nCurrentKindID = rinfo.dwKindID;
        GlobalUserItem.nCurrentServerLevel = rinfo.wServerLevel;
        GlobalUserItem.nCurrentServerID = rinfo.wServerID;
        GlobalUserItem.nCurrentServerType = rinfo.wServerType;
        GameFrameEngine.getInstance().sendLoginRoom(rinfo);
    }

    // taskReward() {
    //     //GameFrameEngine.getInstance().onTaskReward();
    //     //DailyBonusFrame.getInstance().sendSign();

    //     DailyBonusFrame.getInstance().sendGetRewards(11);
    // }

    // update (dt) {}





    // 刷新邮件提示
    refreshMaillTips() {
        // 计算未读邮件数
        let redpoint = 0
        let systemNotice = HallHttpDataMgr.getInstance().systemNoticeData;
        if (systemNotice != null && systemNotice.emaillist != null && systemNotice.emaillist.length > 0) {
            for (let i = 0; i < systemNotice.emaillist.length; i++) {
                let status = systemNotice.emaillist[i].status;
                if (status == 0)
                    redpoint = redpoint + 1
            }
        }

        var red = this.btn_Mail_Newst.node.getChildByName("red");
        if (red) {
            red.active = (redpoint > 0)
        }
        let numNode = this.btn_Mail_Newst.node.getChildByName("num")
        numNode.active = redpoint > 0;
        if (redpoint > 0) {
            numNode.getComponent(Label).string = "" + redpoint;
        }

    }

    // 刷新签到按钮
    flushSignInBtnShow() {
        // if (this.bSignIn)
        // {
        //     // 已首充且签到活动没结束，显示签到按钮
        //     let isShow = GlobalUserItem.firstChargeGiftState && GlobalUserItem.bSignInFlag       
        //     this.bSignIn.node.active = isShow;
        // }

        // if (this.bfirstadd)
        // {
        //     // 未购买首充活动礼包时，显示首充礼包按钮
        //     let isShow = !GlobalUserItem.firstChargeGiftState
        //     this.bfirstadd.node.active = isShow;
        // }
    }

    // 刷新储蓄罐
    flushBonus(nBonus: number, nCash: number) {
        this.setBonusNum(GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText(Number(nBonus)));
        // this.red_point:setVisible(nCash ~= 0 or (data.bonus and data.bonus ~= 0))
    }

    public setBonusNum(numStr: string) {
        let lbonus = this.but_cashback.node.getChildByName("ltopbonum");
        // lbonus.active = true;
        lbonus.getComponent(Label).string = numStr;
    }

    addCoinAniLayer(event) {
        let coinNum = event.cash
        let wdPos = event.wordPos;

        let layer = instantiate(this.coinAniPre)
        layer.getComponent(CoinAction).setStartPos(wdPos);
        let ePos = this.lab_goldNum.node.worldPosition;
        log("[addCoinAniLayer] this.lab_goldNum.node.worldPosition", ePos)
        layer.getComponent(CoinAction).setEndPos(ePos);
        layer.getComponent(CoinAction).setLbNum(coinNum)
        layer.setPosition(v3(0, 0, 0))
        this.hallLayerSp.node.insertChild(layer, 105)
    }

    updateActConfig(event) {
        if (!ExternalFun.checkNodeInMem(this.node)) {
            return
        }
        let countNum = 0
        log("[updateActConfig]", GlobalUserItem.m_gActivityConfig)
        if (GlobalUserItem.m_gActivityConfig && GlobalUserItem.m_gActivityConfig.length > 0) {
            for (let index = 0; index < GlobalUserItem.m_gActivityConfig.length; index++) {
                let iItem = GlobalUserItem.m_gActivityConfig[index]
                if (iItem.label == "bindPhone") {
                    if (!iItem.data) {
                        countNum++;
                    }
                } else if (iItem.data.isSwitch && iItem.label == "weekCard") {
                    countNum++;
                } else if (iItem.data.isSwitch && iItem.data.number > 0) {
                    countNum++;
                }
            }
        }

        let redNode = this.eventCenter_btn.getChildByName("red")
        redNode.active = countNum == 0 ? false : true;
        if (countNum > 0) {
            redNode.getChildByName("num").getComponent(Label).string = "" + countNum
        }

        // vip
        // this.bvip_btn
        let vipData = GlobalUserItem.getActInfoByName("vip")
        if (vipData && vipData.data.isSwitch) {
            this.bvip_btn.node.getChildByName("redpoint").active = vipData.data.number != 0
        }

        let wkData = GlobalUserItem.getActInfoByName("weekCard")
        if (wkData && wkData.data) {
            this.badWkVp.node.active = wkData.data.isSwitch;
        }

        // check in
        let checkIn = GlobalUserItem.getActInfoByName("checkIn")
        if (checkIn && checkIn.data) {
            this.bSignIn.node.active = true;
            this.bSignIn.node.getChildByName("redpoint").active = checkIn.data.number != 0;
        }
    }
}
