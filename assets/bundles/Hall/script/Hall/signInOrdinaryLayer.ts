
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import GameTool from "../../../../Script/Game/GameTool";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HUITYPE, PersistRootMgr } from "../public/PersistRootMgr";
import HallGetCash from "./HallGetCash";
import SignDailyAwardItem from "./SignDailyAwardItem";
import SignInOrdinaryItem from "./SignInOrdinaryItem";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";
import { Button, Component, ProgressBar, _decorator, log,Node, tween, Label, instantiate, v3, Sprite, Prefab, SpriteAtlas } from "cc";

const {ccclass, property} = _decorator;

let goodsId = 101  //首充id

@ccclass("signInOrdinaryLayer")
export default class signInOrdinaryLayer extends Component {


    @property(Button)
    closeBtn: Button = null;

    @property(Node)
    dayLayout: Node = null;

    @property(Node)
    dayItem: Node = null;

    @property(Node)
    dayItem7: Node = null;

    // bottom
    @property(Node)
    bottom_node:Node = null;

    @property(ProgressBar)
    awardPer:ProgressBar = null;

    @property(Label)
    titleLb:Label = null;

    @property(Node)
    timeLb:Node = null;

    @property(Node)
    bdphoneTipNode:Node = null;

    @property(Node)
    bdphoneBg:Node = null;

    @property(Node)
    bdphoneCloseBtn:Node = null;

    @property(Label)
    bdphoneLbInfo1:Label = null;

    @property(Label)
    bdphoneLbInfo2:Label = null;

    @property(Node)
    bind_btn:Node = null;

    @property(Node)
    rechargeTipNode:Node = null;

    @property(Node)
    rechargeTipBg:Node = null;

    @property(Node)
    rechargeTipCloseBtn:Node = null;

    @property(Label)
    rechargeTipLbInfo1:Label = null;

    @property(Label)
    rechargeTipLbInfo2:Label = null;

    @property(Node)
    recharge_btn:Node = null;

    @property(Node)
    week_OK_btn:Node = null;

    @property(Node)
    imgbg: Node = null;
    @property(SpriteAtlas)
    godPicArr:SpriteAtlas = null;

    private _signInData:any = null;

    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }
    start () {

        this.closeBtn.node.on(Node.EventType.TOUCH_END, this.closeFunc, this);

        this.bdphoneCloseBtn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
        this.bind_btn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);

        this.rechargeTipCloseBtn.on(Node.EventType.TOUCH_END, this.btnRechargeCallBack, this);
        this.recharge_btn.on(Node.EventType.TOUCH_END, this.btnRechargeCallBack, this);

        //this.week_OK_btn.on(Node.EventType.TOUCH_END, this.btnWeekTipCallBack, this);

        ExternalFun.getEventCenter().on("SignLayer_Show_Time", this.showTimeNode,this)

        ExternalFun.getEventCenter().on("SignLayer_requset_check_in", this.reqCheckInAward,this)

        ExternalFun.getEventCenter().on("SignLayer_update_init", this.init,this)

        this.init();
        // AudioPlay.getInstance().playEffectCanStop("sound/other/checkin")
    }

    onDisable():void{
        ExternalFun.getEventCenter().targetOff(this)
        AudioPlay.getInstance().stopEffect1()
    }
    // protected onDestroy(): void {
    //     ExternalFun.getEventCenter().targetOff(this)
    
    //     // if(this.m_timeAniTimer){
    //     //     clearInterval(this.m_timeAniTimer)
    //     //     this.m_timeAniTimer = null;
    //     // }
    // }
    
    initRemote(){  
        ExternalFun.delayDisplayWindow(this.node,"signInOrdinaryLayer")
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_chcekin = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/checkin_pic/"
        let url_1 = url_chcekin+"img_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.imgbg.getComponent(Sprite))
        //
        let url_6 = url_commonnew+"common_bg_3.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.bdphoneBg.getComponent(Sprite))
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.rechargeTipBg.getComponent(Sprite))
        //
        let url_7 = url_chcekin+"btn_tibindphone.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_7,this.bind_btn.getComponent(Sprite))

        //宝箱动画
        for (let index = 0; index <4; index++) {
            let pNode = this.bottom_node.getChildByName(`dayAwardItem${index+1}`)
           // pNode.getComponent(SignDailyAwardItem).initRemote()
        }

    }   

    // 初始化
    init()
    {
        this.requestData();
    }

    // private m_timeAniTimer = null;
    showTimeNode(){
        // this.timeLb.parent.active = event.show
        let showTimeNode = false

        for (let index = 0; index < this._signInData.Ordinary.length; index++) {
            if(this._signInData.Ordinary[index].status == 5){
                showTimeNode = true;
            }
        }

        for (let index = 0; index < this._signInData.WeekCard.length; index++) {
            if(this._signInData.WeekCard[index].status == 5){
                showTimeNode = true;
            }
        }
        this.titleLb.string = GlobalLanText.getStr("signInLayer_uiStr1")
        this.timeLb.parent.active = showTimeNode;
        // show time action

        if(this._signInData.Countdown <= 0){
            log("not Countdown")
            return
        }
        // clear timer

        tween(this.timeLb).stop()

        let tNodeAni = tween()
        .call(()=>{
            if(this._signInData.Countdown <= 0){
                tween(this.timeLb).stop()
                this.timeLb.parent.active = false;

            }else{
                this.timeLb.getComponent(Label).string = GameTool.timeStampToClock(this._signInData.Countdown)
                this._signInData.Countdown = this._signInData.Countdown - 1;
            }
        })
        .delay(1)

        tween(this.timeLb).repeatForever(tNodeAni).start()
    }

    // 初始化数据
    initView(pData:any)
    {
        this._signInData = pData;

        this.dayLayout.removeAllChildren()
        let bCurDayFlag = false
        for (let index = 0; index < pData.Ordinary.length; index++) {
            const pD1 = pData.Ordinary[index];
            if(pD1.status == 0){
                bCurDayFlag = true
            }
        }
        // first daily info
        for (let index = 0; index < pData.Ordinary.length; index++) {
            const pD1 = pData.Ordinary[index];

            let item:Node = null
            if(index < 6){
                item = instantiate(this.dayItem)
                item.active = true;
                item.setPosition(v3(0,0,0))
                this.dayLayout.addChild(item)
                item.getComponent(SignInOrdinaryItem).setIconPic(this.godPicArr.getSpriteFrame(`icon_0${index+1}`))
            }else{
                item = this.dayItem7;
                // item.getComponent(SignInOrdinaryItem).setIconPic(index + 1)
                item.getComponent(SignInOrdinaryItem).setIconPic(this.godPicArr.getSpriteFrame(`icon_0${index+1}`))
            }
            item.getComponent(SignInOrdinaryItem).initData(pD1, index,bCurDayFlag)
            item["dayIndex"] = index;
            item["daystatus"] = pD1.status;
            item.on(Node.EventType.TOUCH_END, this.dailyCallBack, this)
        }
        this.showTimeNode();

        // day info bottom percent
        let grandInfo = pData.GrandTotal
        for (let index = 0; index < grandInfo.length; index++) {
            let gInfo = grandInfo[index]
            let pNode = this.bottom_node.getChildByName(`dayAwardItem${index+1}`)
            pNode.getComponent(SignDailyAwardItem).initInfo(gInfo, index, pData.MaxDays);
        }

        // init percent
        let perArr = [
            .1,.2,.4,.55,.7,1,1
        ]
        this.bottom_node.getChildByName("awardbar").getComponent(ProgressBar).progress = perArr[Number(pData.MaxDays-1)] || 0;

    }
    dailyCallBack(event){
        let dayIndex = event.target["dayIndex"]
        log("[dailyCallBack] dayIndex", dayIndex)
        log("[dailyCallBack] IsPhone", this._signInData.IsPhone)
        // test
        // event.target.getComponent(SignInOrdinaryItem).showDoubleAni()
        // return
        // test
        // this.init()
        if(this._signInData.IsPhone){
            if(dayIndex == this._signInData.NowWeek - 1){
                // show 
                this.bdphoneLbInfo1.string = GlobalLanText.getStr("signInLayer_uiStr2")+GlobalUserItem.bindphonereward
                this.bdphoneLbInfo2.string = GlobalLanText.getStr("signInLayer_uiStr3")
                this.bdphoneTipNode.active = true;
                return
            }
        }
        if(this._signInData.isNeedRecharge){ // 没有充值过
            if(dayIndex == this._signInData.NowWeek - 1){
                this.rechargeTipLbInfo1.string = GlobalLanText.getStr("signInLayer_uiStr4")
                this.rechargeTipLbInfo2.string = GlobalLanText.getStr("signInLayer_uiStr5")
                this.rechargeTipNode.active = true;
                return;
            }
        }
        let status = Number(event.target["daystatus"])
        log("[dailyCallBack] status", status)
        if(status == 0 || status == 4){
            // double
            if(status == 4){
                if(event.target.getComponent(SignInOrdinaryItem).gethandAniIsShow()){
                    this.reqgetDoubleGold(dayIndex)
                }
            }else{
                this.reqgetDoubleGold(dayIndex)
            }
        }else if(status == 3 || status == 5){
            // check in
            this.requestGetCheckInGold(dayIndex, status)
        }
    }
    // 请求数据
    requestData()
    {
        SceneManager.getInstance().showWaitLayer(10)

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getCheckInList", "userId="+GlobalUserItem.dwUserID,(err,info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                log("[requestData] info", info);
                if(info.code == 200){
                    this.initView(info.data)
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                    this.node.removeFromParent()
                }
            }else{
                log("[signinlayer req error]")
                this.node.removeFromParent()
            }
        })
    }


    // 关闭按钮
    closeFunc()
    {
        AudioPlay.getInstance().playWindowSound(0);
        this.node.removeFromParent();

        ExternalFun.getEventCenter().emit("CLOSE_POP_SHOW_OTHER")
    }

    btnCallBack(event){
        let tg = event.target
        if(tg == this.bind_btn){
            this.node.removeFromParent()
            ExternalFun.getEventCenter().emit("OPEN_BDPHONE_LAYER")
        }else if(tg == this.bdphoneCloseBtn){
            this.bdphoneTipNode.active = false;
        }
    }
    btnRechargeCallBack(event){
        let tg = event.target
        if(tg == this.recharge_btn){
            this.node.removeFromParent()
            ExternalFun.getEventCenter().emit("addCashLayer")
        }else if(tg == this.rechargeTipCloseBtn){
            this.rechargeTipNode.active = false;
        }
    }
    
    // btnWeekTipCallBack(event){
    //     let tg = event.target
    //     if(tg == this.week_OK_btn){
    //         this.node.removeFromParent()
    //         ExternalFun.getEventCenter().emit("OPEN_WEEK_CARD_LAYER")
    //     }else if(tg == this.close_week_btn){
    //         this.weekTipNode.active = false;
    //     }
    // }
    reqCheckInAward(event){
        log("[reqCheckInAward] event", event)
        if(event.clickWeek){
            this.requestGetCheckInGold1(event.dayIndex, event.status);
        }else{
            this.requestGetCheckInGold(event.dayIndex, event.status);
        }
    }
    
    requestGetCheckInGold(dayIndex, status){
        if(status == 5){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("signInLayer_str1")+ GameTool.timeStampToClock(this._signInData.Countdown))
            return
        }

        SceneManager.getInstance().showWaitLayer(10)
        let params = []
        params.push("userId="+ GlobalUserItem.dwUserID)
        params.push("types=1")
        params.push("week="+ (dayIndex+1))

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getCheckIn", params.join("&"), (err,info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                log("[requestGetCheckInGold] info", info);
                if(info.code == 200){
                    
                    // request again
                    let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
                    lp.getComponent(HallGetCash).set_getAwardNum(info.data.gold)
                    lp.getComponent(HallGetCash).showLayerType(1)
                    let str = `Base Bonus ${this._signInData.Ordinary[dayIndex].gold} x ${this._signInData.Ordinary[dayIndex].nowMultiple}x draw = ${info.data.gold}`
                    lp.getComponent(HallGetCash).showTextTip(str)

                    // today alreay get
                    SignInOrdinaryItem.nowDayReceiveFlag = true;
                    this.requestData()
                    
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("[requestGetCheckInGold req error]")
                this.node.removeFromParent()
            }
        })

    }

    requestGetCheckInGold1(dayIndex, status){
        // week get award
        if(status == 5){
            ExternalFun.getToastLayer().showToast(1.5, "Next collection time is after "+ GameTool.timeStampToClock(this._signInData.Countdown))
            return
        }

        SceneManager.getInstance().showWaitLayer(10)
        let params = []
        params.push("userId="+ GlobalUserItem.dwUserID)
        params.push("types=2")
        params.push("week="+ (dayIndex+1))

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getCheckIn", params.join("&"), (err,info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                log("[requestGetCheckInGold1] info", info);
                if(info.code == 200){
                    
                    // request again
                    let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
                    lp.getComponent(HallGetCash).set_getAwardNum(info.data.gold)
                    lp.getComponent(HallGetCash).showLayerType(1)
                    let str = `Base Bonus ${this._signInData.WeekCard[dayIndex].gold} x ${this._signInData.WeekCard[dayIndex].nowMultiple}x draw = ${info.data.gold}`
                    lp.getComponent(HallGetCash).showTextTip(str)

                    SignInOrdinaryItem.nowDayReceiveFlag1 = true;
                    this.requestData()
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("[requestGetCheckInGold1 req error]")
                this.node.removeFromParent()
            }
        })

    }

    reqgetDoubleGold(dayIndex){
        SceneManager.getInstance().showWaitLayer(10)
        let params = []
        params.push("userId="+ GlobalUserItem.dwUserID)
        params.push("types=1")
        params.push("week="+ (dayIndex+1))

        let dIndex = dayIndex + 1;
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getObtainMultiple", params.join("&"), (err,info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                log("[reqgetDoubleGold] info", info);
                if(info.code == 200){
                    // updata status
                    if(dIndex == 7){
                        if(dIndex == this._signInData.NowWeek){
                            this.dayItem7.getComponent(SignInOrdinaryItem).updateStatus(3)
                        }else{
                            this.dayItem7.getComponent(SignInOrdinaryItem).updateStatus(5)
                        }
                        // action finish and get award
                        if(this.dayItem7){
                            this.dayItem7.getComponent(SignInOrdinaryItem).updateMultiPle(info.data.multiple)
                            this.dayItem7.getComponent(SignInOrdinaryItem).showDoubleAni()
                        }
                    }else{
                        if(dIndex == this._signInData.NowWeek){
                            this.dayLayout.children[dayIndex].getComponent(SignInOrdinaryItem).updateStatus(3)
                        }else{
                            this.dayLayout.children[dayIndex].getComponent(SignInOrdinaryItem).updateStatus(5)
                        }
                        // action finish and get award
                        if(this.dayLayout.children[dayIndex]){
                            this.dayLayout.children[dayIndex].getComponent(SignInOrdinaryItem).updateMultiPle(info.data.multiple)
                            this.dayLayout.children[dayIndex].getComponent(SignInOrdinaryItem).showDoubleAni()
                        }
                    }
                    // wait ani finish
                    // this.requestData()
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("[reqgetDoubleGold req error]")
                this.node.removeFromParent()
            }
        })
    }
}
