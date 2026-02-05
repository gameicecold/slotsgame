// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Node, ScrollView, Label, RichText, Sprite, log, instantiate, v3, assetManager, SpriteFrame, tween, ProgressBar, Button, ImageAsset, Texture2D } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../Script/External/AudioPlay";
import { ExternalFun } from "../../../../Script/External/ExternalFun";
import GameTool from "../../../../Script/Game/GameTool";
import { EventCenter } from "../../../../Script/Model/EventCenter";
import { GlobalUserItem } from "../../../../Script/Model/GlobalUserItem";
import { PublicDefine } from "../../../../Script/Model/PublicDefine";
import SceneManager from "../../../../Script/Model/SceneManager";
import { HttpMgr } from "../../../../Script/Net/HttpMgr";
import { HUITYPE, PersistRootMgr } from "../public/PersistRootMgr";
import HallEventBtn from "./HallEventBtn";
import HallGetCash from "./HallGetCash";
import { GlobalLanText } from "../../../../Script/Lan/GlobalLanText";

@ccclass('HallEventCenterLayer')
export default class HallEventCenterLayer extends Component {

    @property(Node)
    close_btn: Node = null;

    @property(Node)
    event_title: Node = null;

    @property(Node)
    btn_per:Node = null

    @property(ScrollView)
    btn_listView:ScrollView = null

    @property(Node)
    centerNode:Node = null

    @property(Node)
    bdphone_bg:Node = null;

    @property(Node)
    bdphone_btn:Node = null;

    @property(Label)
    lbBdPhoneGold:Label = null;
    
    // first charge
    @property(Node)
    fc_bg:Node = null;

    @property(Node)
    fc_btn:Node = null;

    // invite
    @property(Node)
    inv_bg:Node = null;
    @property(Node)
    inv_btn:Node = null;

    // weekcard
    @property(Node)
    weekcard_bg:Node = null;
    @property(Node)
    weekcard_btn:Node = null;

    // check in
    @property(Node)
    checkIn_bg:Node = null;
    @property(Node)
    checkIn_btn:Node = null;

    // vip
    @property(Node)
    vip_bg:Node = null;
    @property(Node)
    vip_btn:Node = null;


    // dailyrechargerebate
    @property(Node)
    dcrebate_rt_bg:Node = null;
    @property(Node)
    dcrebate_rt_minLb:Node = null;
    @property(Node)
    dcrebate_rt_node:Node = null;

    // dailyCodeRebate
    @property(Node)
    dailylbNode_bg:Node = null
    @property(Node)
    dailylbNode_imgJB1:Node = null
    @property(Node)
    dailylbNode_imgJB2:Node = null
    @property(Node)
    dailylbNode1:Node = null

    @property(Node)
    dailylbNode2:Node = null

    @property(Node)
    dailylbNode3:Node = null

    @property(Label)
    dailybet_lb:Label = null;

    @property(Label)
    dailyawailb_lb:Label = null;

    @property(Node)
    dailyaward_btn:Node = null;

    // weeklyCodeRebate
    @property(Node)
    weeklyAv_bg:Node = null

    @property(Label)
    weeklyAv_lb:Label = null

    @property(Label)
    weeklyTis_lb:Label = null

    @property(Label)
    weeklyLas_lb:Label = null

    @property(Node)
    weekly_rec_pic:Node = null;

    @property(RichText)
    weekly_rct1:RichText = null;

    @property(RichText)
    weekly_rct2:RichText = null;

    @property(Node)
    weekly_btn:Node = null;

    @property(Node)
    weekly_img:Node = null;

    @property(Node)
    weekly_left:Node = null;

    @property(Node)
    weekly_right:Node = null;

    @property(Sprite)
    freeActivityPic:Sprite = null;

    // LIFE-CYCLE CALLBACKS:

    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
        this.initLanguage() 
    }

    start () {
        this.close_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);

        this.bdphone_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.fc_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.inv_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.weekcard_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.checkIn_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);
        this.vip_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);

        // this.dailyaward_btn.on(Node.EventType.TOUCH_END, this.btnCallback, this);

        // GlobalUserItem.m_gActivityConfig
        this.initActivityBtns()
        
        let scalAniNodeArr = [
            this.bdphone_btn, this.fc_btn,this.inv_btn,this.weekcard_btn,this.checkIn_btn,this.vip_btn, this.dailyaward_btn
        ]
        for (let index = 0; index < scalAniNodeArr.length; index++) {
            this.addBtnScaleAni(scalAniNodeArr[index])
        }

        if(GlobalUserItem.bindphonereward){
            this.lbBdPhoneGold.string = GlobalLanText.getStr("public_coin_str1")+GlobalUserItem.bindphonereward
        }
        // AudioPlay.getInstance().playEffectCanStop("sound/other/activity_event")
    }
    protected onDisable(): void {
        AudioPlay.getInstance().stopEffect1()
    }
    initLanguage() {
        if(GlobalLanText.getLanguage() == "Indonesia"){
           let dcrebate_minlbPos = this.dcrebate_rt_minLb.getPosition()
           this.dcrebate_rt_minLb.setPosition(v3(dcrebate_minlbPos.x+35,dcrebate_minlbPos.y,dcrebate_minlbPos.z))
        }
    }
    initRemote(){  
        ExternalFun.delayDisplayWindow(this.node,"HallEventCenterLayer")
        let url_eventCenter = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/eventCenter/"
        let url_1 = url_eventCenter + "title.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.event_title.getComponent(Sprite)) 
        //
        let url_2 = url_eventCenter + "bindphone_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.bdphone_bg.getComponent(Sprite))
        //
        let url_3 = url_eventCenter + "bindphone_btn.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.bdphone_btn.getComponent(Sprite))
        //first charge
        let url_4 = url_eventCenter + "recharge_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_4,this.fc_bg.getComponent(Sprite))
        let url_5 = url_eventCenter + "recharge_btn.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_5,this.fc_btn.getComponent(Sprite))
        //invite
        // let url_6 = url_eventCenter + "invite_bg.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.inv_bg.getComponent(Sprite))
        // let url_7 = url_eventCenter + "invite_bg.png" 
        // ExternalFun.getInstance().loadRemoteSpriteFrame1(url_6,this.inv_bg.getComponent(Sprite))
        //weekcard
        let url_8 = url_eventCenter + "weekcard/weekcard_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_8,this.weekcard_bg.getComponent(Sprite))
        let url_9 = url_eventCenter + "weekcard/btn_weekcard.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_9,this.weekcard_btn.getComponent(Sprite))
        //checkin
        let url_10 = url_eventCenter + "checkin_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_10,this.checkIn_bg.getComponent(Sprite))
        let url_11 = url_eventCenter + "checkin_btn.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_11,this.checkIn_btn.getComponent(Sprite))
        //vip
        let url_12 = url_eventCenter + "vip/vip_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_12,this.vip_bg.getComponent(Sprite))
        let url_13 = url_eventCenter + "vip/vip_btn.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_13,this.vip_btn.getComponent(Sprite))
        //dailyrechargerebate
        let url_14 = url_eventCenter + "dailyRechargeRebate/daily_total_recharge_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_14,this.dcrebate_rt_bg.getComponent(Sprite))
        let url_15 = url_eventCenter + "dailyRechargeRebate/btn_get.png" 
        let url_16 = url_eventCenter + "dailyRechargeRebate/img_receive.png" 
        for (let index = 0; index < this.dcrebate_rt_node.children.length; index++) {
            let iNode = this.dcrebate_rt_node.children[index]
            ExternalFun.getInstance().loadRemoteSpriteFrame1(url_15,iNode.getChildByName("btn_get").getComponent(Sprite))
            ExternalFun.getInstance().loadRemoteSpriteFrame1(url_16,iNode.getChildByName("btn_rec_1").getComponent(Sprite))
        }
        //dailyCodeRebate
        let url_17 = url_eventCenter + "dailyCodeRebate/daily_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_17,this.dailylbNode_bg.getComponent(Sprite))
        let url_18 = url_eventCenter + "dailyCodeRebate/img_jinbi.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_18,this.dailylbNode_imgJB1.getComponent(Sprite))
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_18,this.dailylbNode_imgJB2.getComponent(Sprite))
        let url_19 = url_eventCenter + "dailyCodeRebate/btn_rewards.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_19,this.dailyaward_btn.getComponent(Sprite))
        //weeklyCodeRebate
        let url_20 = url_eventCenter + "weeklyCodeRebate/weekly_bg.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_20,this.weeklyAv_bg.getComponent(Sprite))
        let url_21 = url_eventCenter + "weeklyCodeRebate/receive.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_21,this.weekly_btn.getComponent(Sprite))
        let url_22 = url_eventCenter + "weeklyCodeRebate/receive3.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_22,this.weekly_img.getComponent(Sprite))
        //
    }   

    // update (dt) {}
    private m_lableInfo = [
        "bindPhone", "firstRecharge","invite","weekCard","checkIn","vip","todayRecharge","todayBets","weekBets"
    ]
    btnCallback(event){
        let tg = event.target
        if(tg == this.close_btn){
            AudioPlay.getInstance().playWindowSound(0);
            this.node.removeFromParent()
            ExternalFun.getEventCenter().emit("CLOSE_POP_SHOW_OTHER")
        }else if(tg == this.bdphone_btn){
           
            ExternalFun.getEventCenter().emit("OPEN_BDPHONE_LAYER")
            this.node.removeFromParent()

        }else if(tg == this.fc_btn){
            // first charge
            this.node.removeFromParent()
            ExternalFun.getEventCenter().emit("OPEN_FIRST_CHARGE")
        }else if(tg == this.inv_btn){
            
        }else if(tg == this.weekcard_btn){

            this.node.removeFromParent();
            ExternalFun.getEventCenter().emit("OPEN_WEEK_CARD_LAYER")

        }else if(tg == this.checkIn_btn){
            this.node.removeFromParent();
            ExternalFun.getEventCenter().emit("OPEN_SIGN_IN_7LAYER")
        }else if(tg == this.vip_btn){
            this.node.removeFromParent();
            ExternalFun.getEventCenter().emit("OPEN_VIP_CENTER_LAYER")
        }
    }

    private m_curSelectLb = "";
    initActivityBtns(){
        this.btn_listView.content.removeAllChildren()
        
        log("[initActivityBtns] GlobalUserItem.m_gActivityConfig", GlobalUserItem.m_gActivityConfig)
        for (let index = 0; index < GlobalUserItem.m_gActivityConfig.length; index++) {
            let aConf = GlobalUserItem.m_gActivityConfig[index]
            let tBtn = null
            if(aConf.label == "bindPhone"){
                continue;
                if(aConf.isShowList == 1 && aConf.data != true){
                    tBtn = instantiate(this.btn_per)
                }
            }else{
                if(aConf.isShowList == 1 && aConf.data.isSwitch){
                    tBtn = instantiate(this.btn_per)
                }
            }
            if(tBtn){
                if(aConf.label == "bindPhone" || aConf.label == "weekCard"){
                    tBtn.getComponent(HallEventBtn).bShowRedPoint(true)
                }else{
                    tBtn.getComponent(HallEventBtn).bShowRedPoint(aConf.data.number > 0)
                }
                tBtn.active = true;
                tBtn.setPosition(v3(0))
                tBtn.getComponent(HallEventBtn).setNameLb(aConf.name)
                // tBtn["label"] = aConf.label
                tBtn["info"] = aConf
                tBtn.on(Node.EventType.TOUCH_END, this.itemCallBack, this);

                this.btn_listView.content.addChild(tBtn)
            }
        }

        // default select
        if(this.btn_listView.content.children.length > 0){
            this.itemCallBack({target:this.btn_listView.content.children[0]})
        }

    }

    itemCallBack(event){
        // all false
        for (let index = 0; index < this.btn_listView.content.children.length; index++) {
            this.btn_listView.content.children[index].getComponent(HallEventBtn).bSelect(false)
        }

        let tg = event.target
        if(!tg){
            log("[not found target]")
            return
        }
        tg.getComponent(HallEventBtn).bSelect(true)
        let info = tg["info"]
        let lb = info.label;

        this.m_curSelectLb = lb;
        this.centerShowTheLb(lb)
        // todo
        if(lb == "todayRecharge"){
            this.reqGetDailyRecharge();
        }else if(lb == "todayBets"){
            this.reqDailyCodeAward()
        }else if(lb == "weekBets"){
            this.reqWeekCodeRewardList()
        }else{
            if(lb.indexOf("freeActivity")!=-1){
                ExternalFun.getInstance().loadRemoteSpriteFrame1(info["data"].url,this.freeActivityPic)
                //var self = this;
                // assetManager.loadRemote<ImageAsset>(info["data"].url, (err, imageAsset)=>{

                //     if(!err && imageAsset && self.freeActivityPic){
                //         const spriteFrame = new SpriteFrame();
                //         const texture = new Texture2D();
                //         texture.image = imageAsset;
                //         spriteFrame.texture = texture
                //         self.freeActivityPic.spriteFrame = spriteFrame
                //     }else{
                //         log("[itemCallBack]eeror",err)
                //     }
                // });
            }
        }
    }

    centerShowTheLb(lbName){
        if(!lbName) return
        for (let index = 0; index < this.centerNode.children.length; index++) {
            this.centerNode.children[index].active = false;
        }

        for (let index = 0; index < this.m_lableInfo.length; index++) {
            if(this.m_lableInfo[index] == lbName){
                this.centerNode.children[index].active = true;
                break
            }else{
                if(lbName.indexOf("freeActivity") != -1){
                    this.centerNode.getChildByName("freeActivity").active = true
                    break
                }
            }
            
        }
    }

    addBtnScaleAni(nd){
        if(!nd) return;
        const  ani = tween()
        .to(.5,{scale:v3(0.9,0.9,0.9)} )
        .to(.5,{scale:v3(1,1,1)})
         
        tween(nd).repeatForever(ani).start();
    }

    reqGetDailyRecharge(){
        SceneManager.getInstance().showWaitLayer(10);

        let param = "userId=" + GlobalUserItem.dwUserID;
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getTotalRechargeList",param, (err, info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                if(info.code == 200){
                    this.updateDailyRecharge(info.data)
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("[GetDailyRecharge] error")
            }
        })
    }

    updateDailyRecharge(data){
        if(!data){
            log("[updateDailyRecharge] data not found")
            return
        }
        for (let index = 0; index < this.dcrebate_rt_node.children.length; index++) {
            let iNode = this.dcrebate_rt_node.children[index]
            let textStr = iNode.getChildByName("text")
            textStr.getComponent(Label).string =GlobalLanText.getStr("hallEventCenterLayer_string1")+ `${ExternalFun.formatNumber(Number(data[index].rechargeMoney))}`+GlobalLanText.getStr("hallEventCenterLayer_string2")+`${ExternalFun.formatNumber(Number(data[index].gold))}`
            if(index == 0){
                this.dcrebate_rt_minLb.getComponent(Label).string = ""+ExternalFun.formatNumber(Number(data[index].rechargeMoney))
            }
            // percent
            let perNode = iNode.getChildByName("percent")
            if(data[index].totalRecharge >= data[index].rechargeMoney){
                perNode.getComponent(ProgressBar).progress = 1
            }else{
                let perN = data[index].totalRecharge / data[index].rechargeMoney;
                perNode.getComponent(ProgressBar).progress = perN/100;
            }

            // status
            let btn = iNode.getChildByName("btn_get")
            let img = iNode.getChildByName("btn_rec_1")

            img.active = data[index].status == 1;
            btn.active = data[index].status != 1;

            btn["index"] = index;
            btn["data"] = data[index];
            btn.getComponent(Button).interactable = data[index].status == 2;
            btn.on(Node.EventType.TOUCH_END, this.dailyBtnCallback, this)
            tween(btn).stop()
            if(data[index].status == 2){
                this.addBtnScaleAni(btn)
            }
        }

    }
    dailyBtnCallback(event){
        let tg = event.target;
        let indexTg = tg["index"]
        let dInfo = tg["data"]
        log("[dailyBtnCallback] ", indexTg)
        log("[dailyBtnCallback] dInfo", dInfo)
        if(!tg.getComponent(Button).interactable){
            log("dailyBtnCallback cannot click")
            return
        }
        // get award
        SceneManager.getInstance().showWaitLayer(10);

        let params = []
        params.push("userId=" + GlobalUserItem.dwUserID)
        params.push("rechargeMoney=" + dInfo.rechargeMoney)
        params.push("level=" + (indexTg+1))

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getTotalRechargeGold", params.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err && info){
                if(info.code == 200){
                    this.reqGetDailyRecharge(); 
                    ExternalFun.getEventCenter().emit("REFRESH_ACT_CONFIG")
                    this.showAwardInfo(info.data)

                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("[dailyBtnCallback] get award error")
            }
        })
    }

    showAwardInfo(num){
        let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
        lp.getComponent(HallGetCash).set_getAwardNum(num)
        lp.getComponent(HallGetCash).showLayerType(1)
        GlobalUserItem.lUserScore += num;
        ExternalFun.getEventCenter().emit("UPDATE_GOLD");
    }

    reqDailyCodeAward(){
        SceneManager.getInstance().showWaitLayer(10);

        let param = "userId=" + GlobalUserItem.dwUserID;
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getTodayBetsList",param, (err, info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                if(info.code == 200){
                    this.updateDailyCodeReward(info.data)
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("[GetDailyRecharge] error")
            }
        })
    }

    updateDailyCodeReward(idata){
        if(!idata){
            log("[updateDailyCodeReward] not found data")
            return
        }

        log("[updateDailyCodeReward] data", idata)
        for (let index = 0; index < idata.dataList.length; index++) {
            let info = idata.dataList[index];
            this.dailylbNode1.children[index].getComponent(Label).string = info.totalBets + "+"
            this.dailylbNode2.children[index].getComponent(Label).string = info.list[0].bounsRate + "%"
            this.dailylbNode3.children[index].getComponent(Label).string = info.list[1].bounsRate + "%"
        }

        // this.dailyt
        this.dailybet_lb.string = "" + ExternalFun.formatNumber(Number(idata.totalBets)) 
        this.dailyawailb_lb.string = "" + ExternalFun.formatNumber(Number(idata.rewards/1000)) 
        if(idata.rewardsAvailable == 0){
            this.dailyaward_btn.getChildByName("award_num").getComponent(Label).string = "0"
        }else{
            this.dailyaward_btn.getChildByName("award_num").getComponent(Label).string = "" + ExternalFun.formatNumber(Number(idata.rewardsAvailable/1000)) ;
        }
        
        this.dailyaward_btn["dinfo"] = idata;
        this.dailyaward_btn.on(Node.EventType.TOUCH_END, this.dailyCodeBtnCallback, this)
    }
    dailyCodeBtnCallback(event){
        let tg = event.target
        let info = tg["dinfo"]
        if(info.rewardsAvailable/1000 < info.lessGetAmount){
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("hallEventCenterLayer_str1")+info.lessGetAmount)
            return
        }

        let params = "userId=" + GlobalUserItem.dwUserID
        // send award todo
        SceneManager.getInstance().showWaitLayer(10);

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getTodayBetsGold", params, (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err && info){
                if(info.code == 200){
                    this.reqDailyCodeAward();

                    ExternalFun.getEventCenter().emit("REFRESH_ACT_CONFIG")
                    this.showAwardInfo(info.data/1000)

                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("[dailyBtnCallback] get award error")
            }
        })
    }

    reqWeekCodeRewardList(){
        SceneManager.getInstance().showWaitLayer(10);

        let param = "userId=" + GlobalUserItem.dwUserID;
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getWeekBetsList",param, (err, info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                if(info.code == 200){
                    this.updateWeekCodeReward(info.data)
                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("[GetDailyRecharge] error")
            }
        })
    }
    updateWeekCodeReward(wData){
        if(!wData){
            log("[updateWeekCodeReward] not found")
            return
        }
        log("[updateWeekCodeReward]", wData)

        let awardStatus = wData.status
        this.weekly_img.active = awardStatus == 1;
        this.weekly_btn.active = awardStatus != 1;

        
        this.weekly_btn.getComponent(Button).interactable = awardStatus == 0;
        if(awardStatus == 0){
            this.weekly_btn.on(Node.EventType.TOUCH_END, this.weekCodeBtnCallback, this)
            this.addBtnScaleAni(this.weekly_btn)
        }else{
            tween(this.weekly_btn).stop();
        }

        this.weeklyAv_lb.string = GlobalLanText.getStr("public_coin_str1") +ExternalFun.formatNumber(Number( wData.gold));
        this.weeklyTis_lb.string = "" + ExternalFun.formatNumber(Number(wData.thisWeek));
        this.weeklyLas_lb.string = "" + ExternalFun.formatNumber(Number(wData.lastWeek)); 

        for (let index = 0; index < wData.configList.length; index++) {
            let cinfo = wData.configList[index];
            this.weekly_left.children[index].getComponent(Label).string = "" + ExternalFun.formatNumber(Number(cinfo.bets));
            this.weekly_right.children[index].getComponent(Label).string = "" +ExternalFun.formatNumber(Number(cinfo.gold));
        }

        let rcStr1 = `<color=#FFFFFF>${GlobalLanText.getStr("hallEventCenterLayer_string3")}<color=#FC1DFF>${ExternalFun.formatNumber(Number(wData.firstBets))}<color=#FFFFFF>${GlobalLanText.getStr("hallEventCenterLayer_string4")}</color>`
        this.weekly_rct1.string = rcStr1

        let rcStr2 = `<color=#FC1DFF> ${ExternalFun.formatNumber(Number(wData.lastGold))}<color=#FFFFFF>${GlobalLanText.getStr("hallEventCenterLayer_string5")}</color>`
        this.weekly_rct2.string = rcStr2
    }

    weekCodeBtnCallback(event){
        let tg = event.target
        if(!tg.getComponent(Button).interactable){
            log("[weekCodeBtnCallback] check it")
            return
        }

        let params = "userId=" + GlobalUserItem.dwUserID
        // send award todo
        SceneManager.getInstance().showWaitLayer(10);

        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getWeekBetsGold", params, (err, info)=>{
            SceneManager.getInstance().hideWaitLayer();
            if(!err && info){
                if(info.code == 200){
                    this.reqWeekCodeRewardList();

                    ExternalFun.getEventCenter().emit("REFRESH_ACT_CONFIG")
                    this.showAwardInfo(info.data)

                }else{
                    ExternalFun.getToastLayer().showToast(1.5, info.msg)
                }
            }else{
                log("[weekCodeBtnCallback] get award error")
            }
        })

    }
}
