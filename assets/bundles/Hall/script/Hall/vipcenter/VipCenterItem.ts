// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Node, Sprite, Label, assetManager, tween, Button, UIOpacity,log, Tween, builtinResMgr, SpriteFrame } from 'cc';
const {ccclass, property} = _decorator;

import { HallHttpDataMgr } from "../../External/HallDataMgr";
import { ExternalFun } from "../../../../../Script/External/ExternalFun";
import SceneManager from "../../../../../Script/Model/SceneManager";
import { GlobalUserItem } from "../../../../../Script/Model/GlobalUserItem";
import { HttpMgr } from "../../../../../Script/Net/HttpMgr";
import { PublicDefine } from "../../../../../Script/Model/PublicDefine";
import { HUITYPE, PersistRootMgr } from "../../public/PersistRootMgr";
import HallGetCash from "../HallGetCash";
import { GlobalLanText } from '../../../../../Script/Lan/GlobalLanText';

@ccclass('VipCenterItem')

export default class VipCenterItem extends Component {

    @property(Node)
    vipLevelNode1: Node = null;

    @property(Node)
    vipLevelNode2: Node = null;

    @property(Sprite)
    vipNumSp:Sprite = null;

    @property(Node)
    imgGuan1 :Node = null

    @property(Node)
    imgGuan2 :Node = null

    @property(Node)
    imgGuan3 :Node = null

    @property(Label)
    dayNumLb1:Label = null

    @property(Label)
    dayNumLb2:Label = null

    @property(Node)
    curVLevel:Node = null;

    @property(Label)
    textLb:Label = null;

    @property(Label)
    textLb1:Label = null;

    @property(Label)
    textLb2:Label = null;

    @property(Label)
    textLb3:Label = null;

    @property(Node)
    recive_pic:Node = null;

    @property(Node)
    recive_pic1:Node = null;

    @property(Node)
    recive_pic2:Node = null;

    @property(Node)
    ani1:Node = null

    @property(Node)
    ani2:Node = null

    @property(Sprite)
    headFrame:Sprite = null;

    @property(Node)
    receiveBtn:Node = null;

    // LIFE-CYCLE CALLBACKS:

    onLoad () {
        if(GlobalLanText.getLoadRemoteSwitch()){
            this.initRemote()
        }
    }

    private m_myLevelInfo = null;
    private m_ReceiveType = 0
    private m_ReceiveStr = ""
    start () {
        
        this.receiveBtn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
    }
    onDisable():void{
        ExternalFun.getEventCenter().targetOff(this)
    }
    
    initRemote(){  
       // ExternalFun.delayDisplayWindow(this.node)
        let url_commonnew = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/commonnew/"
        let url_vipCenter = GlobalLanText.lanDownLoadUrl + "hall/texture/pngdir/vipCenter/"
        let url_1 = url_vipCenter+"img_cur_level.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_1,this.curVLevel.getComponent(Sprite))
        //
        let url_2 =  url_vipCenter+"btn_receive_1.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_2,this.receiveBtn.getComponent(Sprite)) 
        //
        let url_3 =  url_vipCenter+"img_receive.png" 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.recive_pic.getComponent(Sprite)) 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.recive_pic1.getComponent(Sprite)) 
        ExternalFun.getInstance().loadRemoteSpriteFrame1(url_3,this.recive_pic2.getComponent(Sprite)) 
    }   
    // update (dt) {}
    btnCallBack(event){
        let tag = event.target
        if(tag == this.receiveBtn){
            // todo
            this.reciveAwardCb()
        }
    }

    setMyLevelInfo(info){
        this.m_myLevelInfo = info;
    }

    private m_info = null;
    initInfo(info){
        
        this.m_info = info;
        this.curVLevel.active = info.level == this.m_myLevelInfo.nowLevel

        this.vipLevelNode2.active = info.level == this.m_myLevelInfo.nowLevel
        this.vipLevelNode1.active = info.level != this.m_myLevelInfo.nowLevel

        // let vStr = `img_vip_${info.level}`
        // this.vipNumSp.spriteFrame = ExternalFun.getAtlasSpriteFrame("images/gdHall/viptag/viptag", vStr, assetManager.getBundle('Hall'));

        let vipInfo = HallHttpDataMgr.getInstance().hallvipInfo
        if(vipInfo.type == "recharge"){
            this.textLb.string = "" + ExternalFun.formatNumber(Number(info.totalRecharge)) 
        }else{
            this.textLb.string = "" + ExternalFun.formatNumber(Number(info.totalBets)) 
        }

        this.textLb1.string = "" + ExternalFun.formatNumber(Number(info.levelInfo.gold)) 
        this.textLb2.string = "" + ExternalFun.formatNumber(Number(info.weekInfo.gold)) 
        this.textLb3.string = "" + ExternalFun.formatNumber(Number(info.monthInfo.gold)) 
        
        // status first hid it
        this.recive_pic.active = false;
        this.recive_pic1.active = false;
        this.recive_pic2.active = false;

        this.ani1.active = false
        this.ani2.active = false

        this.dayNumLb1.string = GlobalLanText.getStr("VipCenterItem_uiStr1")
        this.dayNumLb2.string = GlobalLanText.getStr("VipCenterItem_uiStr2")
        this.dayNumLb1.node.parent.active = info.level == this.m_myLevelInfo.nowLevel
        this.dayNumLb2.node.parent.active = info.level == this.m_myLevelInfo.nowLevel

        // level status
        let lvStatus = info.levelInfo.status;
        this.imgGuan1.active = lvStatus == 1
        if(lvStatus == 1){
            Tween.stopAllByTarget(this.imgGuan1.getComponent(UIOpacity))
            this.imgGuan1.getComponent(UIOpacity).opacity = 100 
            let guanAni1 = tween()
            .to(1,{opacity:255})
            .to(1, {opacity:0})

            tween(this.imgGuan1.getComponent(UIOpacity)).repeatForever(guanAni1).start()
        }else if(lvStatus == 2){
            this.recive_pic.active = true
        }

        let wkStatus = info.weekInfo.status;
        let wkcauseOfNonClaim = info.weekInfo.causeOfNonClaim;
        this.imgGuan2.active = wkStatus == 1
        
        if(wkStatus == 1){

            Tween.stopAllByTarget(this.imgGuan2.getComponent(UIOpacity))
            this.imgGuan2.getComponent(UIOpacity).opacity = 100 
            let guanAni1 = tween()
            .to(1,{opacity:255})
            .to(1, {opacity:0})

            tween(this.imgGuan2.getComponent(UIOpacity)).repeatForever(guanAni1).start()

        }else if(wkStatus == 3){
            if(this.m_myLevelInfo.nowLevel > info.level){
                this.ani1.active = true;
            }
        }else if(wkStatus == 2){
            this.recive_pic1.active = true
        }

        let mtStatus = info.monthInfo.status
        let mtcauseOfNonClaim = info.weekInfo.causeOfNonClaim;
        this.imgGuan3.active = mtStatus == 1
        if(mtStatus == 1){
            Tween.stopAllByTarget(this.imgGuan3.getComponent(UIOpacity))
            this.imgGuan3.getComponent(UIOpacity).opacity = 100 
            let guanAni1 = tween()
            .to(1,{opacity:255})
            .to(1, {opacity:0})

            tween(this.imgGuan3.getComponent(UIOpacity)).repeatForever(guanAni1).start()
        }else if(mtStatus == 3){
            if(this.m_myLevelInfo.nowLevel > info.level){
                this.ani2.active = true;
            }
        }else if(mtStatus == 2){
            this.recive_pic2.active = true
        }

        let hStr = `head_frame_${info.level}`
        this.headFrame.spriteFrame = ExternalFun.getAtlasSpriteFrame(GlobalLanText.getLoadDir() + "/headframe/headvipframe1", hStr, assetManager.getBundle('Hall'));
        // this.headFrame.spriteFrame = ExternalFun.getSpriteCache("Hall_vipHeadFrame").getSpriteFrame(hStr);

        let showReBtn = false
        if(lvStatus == 1 || wkStatus == 1 || mtStatus == 1){
            showReBtn = true
            this.m_ReceiveType = 1
        }else{
            if(wkcauseOfNonClaim != "" || mtcauseOfNonClaim != ""){
                showReBtn = true
                this.m_ReceiveType = 2
                this.m_ReceiveStr = wkcauseOfNonClaim + "\n" + mtcauseOfNonClaim
            } 
        }
        
        let mtStr = showReBtn?`ui-sprite-material`:`ui-sprite-gray-material`
        this.receiveBtn.getComponent(Sprite).customMaterial = builtinResMgr.get(mtStr)
        this.receiveBtn.getComponent(Button).interactable = showReBtn
    }

    initVipSp(sp:SpriteFrame){
        this.vipNumSp.spriteFrame = sp;
    }
    public static receivelevelAward = 0;
    reciveAwardCb(){
        if(!this.receiveBtn.getComponent(Button).interactable){
            log("[reciveAwardCb] cannot get")
            return
        }
        if(this.m_ReceiveType == 2){ //弹框
            ExternalFun.getTipLayer().showTip(this.m_ReceiveStr, () => {
            }, 1);
            return
        }
        log("[reciveAwardCb] info", this.m_info)
        VipCenterItem.receivelevelAward = this.m_info.level;

        let param = []
        param.push("userId=" + GlobalUserItem.dwUserID)
        param.push("level=" + this.m_info.level)

        SceneManager.getInstance().showWaitLayer(10)
        HttpMgr.getInstance().sendRequest_fastGet(PublicDefine.MAIN_URL_HEAD + "/active/getVipGold", param.join("&"), (err, info)=>{
            SceneManager.getInstance().hideWaitLayer()

            if(!err && info){
                if(info.code == 200){
                    log("[reciveAwardCb]info.data", info.data)
                    let isLevelUp = this.m_info.levelInfo.status == 1
                    let lp = PersistRootMgr.getInstance().addLayer(HUITYPE.GET_CASH)
                    lp.getComponent(HallGetCash).showLayerType(1)
                    lp.getComponent(HallGetCash).showMultAward(info.data, {isLevelUp:isLevelUp, level:this.m_info.level})
                    
                    ExternalFun.getEventCenter().emit("REQ_MY_VIP_INFO") 
                }else{
                    ExternalFun.getToastLayer().showToast(2, info.msg)
                }
            }else{
                log("[reciveAwardCb] get gold error")
            }
        })

    }
}
